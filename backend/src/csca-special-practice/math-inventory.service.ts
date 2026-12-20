import { Injectable, Logger, OnApplicationBootstrap, OnModuleDestroy } from '@nestjs/common';
import { createHash, randomUUID } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service';
import { VerifiedQuestionSupplyService } from '../question-engine-plugin/verified-question-supply.service';
import type { MathDifficulty } from '../question-engine-plugin/verified-math143.adapter';
import { AdaptiveQuestionProviderService } from './adaptive-question-provider.service';
import { ADAPTIVE_DIAGNOSTIC_ROUND_SIZE, ADAPTIVE_ROUND_SIZE, AdaptivePlannedTopic } from './csca-adaptive.types';
import { buildMathInitialDiagnosticPlan, diagnosticDifficultyBand } from './math-initial-diagnostic.policy';
import { MATH_ENGINE_SOURCE } from './math-engine-question.policy';

const ID = 'verified-math-143-inventory';
const SCAN_MS = 15 * 60_000;
const LEASE_MS = 5 * 60_000;
const BANDS = ['basic', 'medium', 'hard'] as const;
function setting(key:string, fallback:number, min:number, max:number) {
  const n=Number(process.env[key]);
  return Number.isInteger(n) && n>=min && n<=max ? n : fallback;
}
export function stockSettings() {
  const practice=setting('MATH143_INVENTORY_BATCHES',20,2,60)*ADAPTIVE_ROUND_SIZE;
  return {
    practice, low:Math.min(practice,setting('MATH143_LOW_WATER',30,5,300)),
    copies:setting('MATH143_DIAGNOSTIC_SETS',10,1,30)
  };
}

// Business clock is fixed at UTC+8, independent of the server's OS timezone.
// Invalid windows fail closed. End is exclusive, overnight windows are valid.
export function mathRefillWindow(now:Date) {
  const window=process.env.MATH143_REFILL_WINDOW ?? '02:00-06:00';
  const match=/^([01]\d|2[0-3]):([0-5]\d)-([01]\d|2[0-3]):([0-5]\d)$/.exec(window);
  if (!match) return false;
  const start=Number(match[1])*60+Number(match[2]), end=Number(match[3])*60+Number(match[4]);
  const minute=((now.getUTCHours()+8)%24)*60+now.getUTCMinutes();
  return start<=end ? minute>=start && minute<end : minute>=start || minute<end;
}

type Need = {
  topic: AdaptivePlannedTopic;
  band: MathDifficulty;
  diagnostic: boolean;
  target: number;
  low: number;
  scope?: 'math-solid-vector' | 'math-complex';
};

@Injectable()
export class MathInventoryService implements OnApplicationBootstrap, OnModuleDestroy {
  private readonly logger = new Logger(MathInventoryService.name);
  private readonly owner = randomUUID();
  private timer?: NodeJS.Timeout;
  private running?: ReturnType<MathInventoryService['reconcile']>;
  private stopped = false;

  constructor(private readonly prisma: PrismaService, private readonly provider: AdaptiveQuestionProviderService,
    private readonly supply: VerifiedQuestionSupplyService) {}

  private enabled(manual:boolean) {
    return !this.stopped && (manual
      ? process.env.MATH143_PREBUILD_ENABLED==='true'
      : process.env.MATH143_INVENTORY_ENABLED==='true' && mathRefillWindow(new Date())) && this.supply.isEnabled();
  }

  onApplicationBootstrap() {
    if (process.env.MATH143_INVENTORY_ENABLED === 'true') this.schedule(500);
  }
  async onModuleDestroy() {
    this.stopped = true;
    clearTimeout(this.timer);
    await this.running;
  }
  private schedule(delay:number) {
    if(this.stopped || process.env.MATH143_INVENTORY_ENABLED!=='true')return;
    clearTimeout(this.timer);
    this.timer=setTimeout(()=>{void this.runOnce();},delay);
    this.timer.unref();
  }

  // A manual fill is an explicit operator action, never called by a student request.
  runOnce(manual=false) {
    if(this.running)return this.running;
    clearTimeout(this.timer);
    this.running=this.reconcile(manual).catch((error:unknown)=>{
      this.logger.warn({event:'math_inventory_unavailable',error:error instanceof Error ? error.name:'unknown'});
      if(manual)throw error;
      return undefined;
    }).finally(()=>{
      this.running=undefined;
      this.schedule(mathRefillWindow(new Date()) ? SCAN_MS : 60_000);
    });
    return this.running;
  }

  private async baseline() {
    const topics=await this.prisma.cscaExamTopic.findMany({where:{subject:'math',status:'published'}});
    const plan=buildMathInitialDiagnosticPlan(topics,this.supply.diagnosticCatalog(),ADAPTIVE_DIAGNOSTIC_ROUND_SIZE);
    const {practice,low,copies}=stockSettings();
    const diagnostic=new Map<string,Need>();
    const canonical=new Map<number,AdaptivePlannedTopic>();
    for(const topic of plan.plannedTopics){
      canonical.set(topic.topicId,topic);
      const band=diagnosticDifficultyBand(topic.targetDifficulty);
      const key=topic.topicId+':'+band;
      const n=diagnostic.get(key) ?? {topic,band,diagnostic:true,target:0,low:0};
      n.target+=copies;
      n.low+=Math.min(copies,3);
      diagnostic.set(key,n);
    }
    const needs=[...diagnostic.values()];
    for(const band of BANDS)for(const topic of canonical.values()){
      // Legacy vector and complex practice consume disjoint parts of one
      // canonical bucket. These are subsets of the same stock, never copies.
      if (topic.code === 'M-ALG-001') {
        for (const scope of ['math-solid-vector', 'math-complex'] as const) {
          if (!topics.some(t => t.code === scope)) continue;
          const target = Math.floor(practice / 2);
          needs.push({ topic, band, diagnostic: false, scope, target, low: Math.min(low, Math.ceil(target * .6)) });
        }
      }
      needs.push({topic,band,diagnostic:false,target:practice,low});
    }
    return needs;
  }

  private async available(n:Need) {
    // Count only eligible IDs, including quality holds, publication rules,
    // diagram checks, identity de-duplication and the actual difficulty.
    const count=await this.prisma.cscaQuestion.count({where:{
      topicId:n.topic.topicId,sourceType:MATH_ENGINE_SOURCE,status:'approved'
    }});
    if(!count)return [];
    const plan=n.diagnostic?Array(count).fill(n.topic):[n.topic];
    return (await this.provider.pickQuestions(null,plan,count,n.band,{
      initialMathDiagnostic:n.diagnostic,inventory:n.diagnostic?'diagnostic':'practice',inventoryScope:n.scope
    })).map(q=>q.questionId);
  }

  private async deficit(n:Need,eligible:number[]) {
    // Sharing questions across students means the maximum personal deficit
    // determines demand. Active learners retain their entire exposure history.
    const groups=eligible.length ? await this.prisma.cscaQuestionExposure.groupBy({
      by:['userId'],where:{source:'adaptive_round:csca_question',questionId:{in:eligible}},
      having:{lastSeenAt:{_max:{gte:new Date(Date.now()-30*86400000)}}},
      _count:{questionId:true},orderBy:{_count:{questionId:'desc'}},take:1
    }) : [];
    const seen=groups[0]?._count.questionId ?? 0;
    const unseen=eligible.length-seen;
    return Math.max(0, n.scope ? 0 : n.target - eligible.length, unseen < n.low ? n.target - unseen : 0);
  }

  private async reconcile(manual:boolean) {
    if(!this.enabled(manual))return;
    const state = this.prisma.questionSupplySchedulerState;
    await state.createMany({ data: [{ id: ID }], skipDuplicates: true });
    const now = new Date();
    const claim = await state.updateMany({
      where: { id: ID, OR: [{ leaseOwner: null }, { leaseUntil: { lt: now } }] },
      data: { leaseOwner: this.owner, leaseUntil: new Date(Date.now() + LEASE_MS), lastStatus: 'running', lastStartedAt: now }
    });
    if (!claim.count) {
      if(manual)throw Error('math_inventory_busy');
      return;
    }
    const owned={id:ID,leaseOwner:this.owner};
    const summary={scanned:0,supplied:0,failed:0,manual,deferred:false,shortfalls:[] as string[],resume:{} as Record<string,number>};
    let lost=false;
    const heartbeat=setInterval(()=>{
      void state.updateMany({where:owned,data:{leaseUntil:new Date(Date.now()+LEASE_MS)}})
        .then(result=>{if(!result.count)lost=true;}).catch(()=>{lost=true;});
    },60000);
    heartbeat.unref();
    try {
      // Save a target before the first chunk. A process restart or the end
      // of the window must not strand a refill just above the low watermark.
      const previous=await state.findUniqueOrThrow({where:{id:ID},select:{lastSummary:true}});
      const resume=(previous.lastSummary as {resume?:Record<string,number>} | null)?.resume;
      if(resume)summary.resume={...resume};
      const needs=await this.baseline();
      for(const n of needs){
        if(lost||!this.enabled(manual)){summary.deferred=true;break;}
        const bucket=[n.scope ?? n.topic.code,n.band,n.diagnostic?'diagnostic':'practice',n.target].join(':');
        try{
          summary.scanned++;
          const ids=await this.available(n);
          let missing=Math.max(await this.deficit(n,ids),(summary.resume[bucket]??0)-ids.length);
          const initial=missing;
          if (missing > 0) {
            summary.resume[bucket]=ids.length+missing;
            const saved=await state.updateMany({where:owned,data:{lastSummary:summary}});
            if(!saved.count){lost=true;break;}
          }
          while(missing>0){
            if(lost||!this.enabled(manual)){summary.deferred=true;break;}
            const count=Math.min(10,missing);
            const key=createHash('sha256').update(JSON.stringify([n.topic.topicId,n.band,n.diagnostic,n.target,
              ids,Math.floor(Date.now()/SCAN_MS)])).digest('hex');
            const fresh=await this.supply.prepareInventory(n.topic,n.band,n.diagnostic,count,key,n.scope);
            if(fresh.length!==count||fresh.some(id=>ids.includes(id)))throw Error('math_inventory_no_progress');
            ids.push(...fresh);
            summary.supplied+=fresh.length;
            missing-=fresh.length;
          }
          if(initial&&!summary.deferred){
            const verified=await this.available(n);
            if(verified.length<summary.resume[bucket] || await this.deficit(n,verified))throw Error('math_inventory_not_eligible');
          }
          if(!summary.deferred)delete summary.resume[bucket];
        }catch{
          summary.failed++;
          summary.shortfalls.push(bucket);
          this.logger.warn({event:'math_inventory_refill_failed',topic:n.topic.code,band:n.band,diagnostic:n.diagnostic});
        }
      }
      if(lost)throw Error('math_inventory_lease_lost');
    }catch(error){
      summary.failed++;
      throw error;
    }finally{
      clearInterval(heartbeat);
      await state.updateMany({where:owned,data:{
        lastSummary:summary,lastCompletedAt:new Date(),lastStatus:summary.failed?'failed':'succeeded',
        lastErrorCode:summary.failed?'MATH_INVENTORY_INCOMPLETE':null,leaseOwner:null,leaseUntil:null
      }});
      this.logger.log({event:'math_inventory_checked',...summary});
    }
    if(manual&&(summary.failed||summary.deferred))throw Error('math_inventory_incomplete');
    return summary;
  }
}
