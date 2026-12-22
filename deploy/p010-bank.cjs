'use strict';
// Run with the pinned candidate image, without bootstrapping Nest or its background workers.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const crypto = require('node:crypto');
const { PrismaClient } = require('/app/backend/node_modules/@prisma/client');
const base = '/app/backend/dist/backend/src/';
const domain = name => require(base + 'csca-special-practice/' + name);
const { CscaSpecialPracticeService } = domain('csca-special-practice.service');
const { AdaptivePlannerService } = domain('adaptive-planner.service');
const { AdaptiveQuestionProviderService } = domain('adaptive-question-provider.service');
const { isOrdinaryPracticeOnlyQuestion, isReservedForVerification } = domain('student-question-eligibility');
const { questionContentHash, hasMathEnglishContent } = domain('math-engine-question.policy');
const { scienceCounterpart, legacyStem } = domain('student-topic-binding');
const { ADAPTIVE_EXPOSURE_SOURCE } = domain('csca-adaptive.types');
const { validateCscaSyllabusImportPayload } = require(base + 'ai-questioning/ai-questioning.service');
const digest = '74e6e6838d9b51f380aa3955ae4afba8ff0d0d3d005c7d8df5f7cbb1628e12a0';
const archive = '9e1db63e241f5bf0a2c00392dcbbaca025546641133d994c814ce1cdc9bbbc2b';
const gapCodes = ['C-MATTER-001', 'C-EXP-002'];
const prefix = 'p010-' + digest.slice(0,12) + '-';
const audit = { module:'p010-bank', resourceType:'question_release', resourceId:digest };
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const canonical = v => Array.isArray(v) ? v.map(canonical) : v && typeof v === 'object'
  ? Object.fromEntries(Object.keys(v).sort((a,b)=>a.localeCompare(b)).map(k=>[k,canonical(v[k])])) : v;
const fingerprint = value => hash(JSON.stringify(canonical(value)));
const norm = s => s.normalize('NFKC').replace(/^[【\[][^】\]]+[】\]]第\s*\d+\s*题[，,]\s*/u,'')
  .replace(/[−–]/gu,'-').replace(/\s+/gu,'').trim();
const ids = rows => rows.map(r=>r.id);
const languages = ['zh','en'];
const orderBy = {id:'asc'};
let phase = 'package';
const op = process.argv[2];
const db = new PrismaClient();
function load() {
  const bytes = fs.readFileSync('/bank.gz');
  assert.equal(hash(bytes),archive);
  const d = JSON.parse(require('node:zlib').gunzipSync(bytes,{maxOutputLength:16000000}));
  assert.equal(fingerprint(d),digest);
  assert(!d.formalPublicationAllowed && !d.studentPublicationAllowed && !d.humanReviewCompleted);
  const index = new Map(d.items.map(i=>[i.key,i]));
  assert.deepEqual([d.items.length,index.size,d.bindings.length,d.payload.topics.length],[922,922,481,35]);
  const stems = new Set();
  for (const i of d.items) {
    assert.equal(i.source.kind,'independent_syllabus_editorial');
    assert.equal(fingerprint({zh:i.localizations.zh,en:i.localizations.en}),i.bilingualContentSha256);
    for (const lang of languages) {
      const s = norm(i.localizations[lang].prompt);
      assert(s && !stems.has(s));
      stems.add(s);
    }
  }
  const codes = [...new Set(d.items.map(i=>i.topicCode))];
  assert.equal(codes.length,47);
  const verification = d.items.filter(i=>i.role==='independent_verification');
  assert.equal(verification.length,441);
  const bound = new Set();
  for (const t of d.payload.topics) {
    const slug = t.slug;
    assert.equal(t.status,'draft');
    t.slug = prefix + slug.replace(/^review-\d+-/,'');
    t.description = t.title + ' · 双语专项练习';
    t.studyAdvice = '先独立作答，再结合解析复盘错题。';
    for (const q of t.questions) {
      const b = d.bindings.find(b=>b.topicSlug===slug && b.orderNumber===q.orderNumber);
      const i = index.get(b.candidateKey);
      assert(i && !bound.has(i.key) && i.role!=='independent_verification');
      bound.add(i.key);
      assert.equal(q.status,'draft');
      assert.equal(i.topicCode,b.canonicalExamTopicCode);
      assert.equal(i.subject,t.subject);
      assert.equal(isOrdinaryPracticeOnlyQuestion(q),i.role==='ordinary_practice_followup');
      q.localizations._candidateBatch = { digest,key:i.key,topicCode:i.topicCode,role:i.role,content:i.bilingualContentSha256 };
    }
  }
  assert.equal(bound.size,481);
  return {index,stems,codes,verification,payload:d.payload};
}

async function checkTarget(tx) {
  const u = new URL(process.env.DATABASE_URL);
  assert(u.hostname==='db' && (u.port || '5432')==='5432' && u.pathname==='/moodlelike' && u.username==='postgres');
  assert.equal(u.searchParams.get('schema') ?? 'public','public');
  const [r] = await tx.$queryRawUnsafe("SELECT current_database() AS db, current_user AS usr, pg_try_advisory_xact_lock(491216,1010) AS locked, max(migration_name) AS latest FROM _prisma_migrations WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL");
  assert(r.locked && r.usr==='postgres' && r.db==='moodlelike' && r.latest==='0105_math_inventory_identity_lookup');
}
async function approval(tx) {
  const approvedBy = process.argv[3];
  if (approvedBy==='rehearsal') {
    // This path is confined to the disposable QA fixture, even when invoked directly.
    assert.equal(process.env.P010_FIXTURE,'p010qa01');
    assert.equal(await tx.user.count(),8);
    assert.equal(await tx.user.count({where:{email:{endsWith:'@example.test'}}}),8);
    assert.equal(await tx.cscaQuestion.count(),3800);
    assert.equal(await tx.specialPracticeQuestion.count(),960);
    assert.equal(await tx.cscaAdaptiveRoundItem.count(),360);
    return {rehearsal:true,revision:'local'};
  }
  assert(!process.env.P010_FIXTURE);
  assert.match(approvedBy || '',/^approve-922:[a-zA-Z0-9._-]{2,64}$/);
  assert.match(process.argv[4] || '',/^[0-9a-f]{40}$/);
  return {rehearsal:false,approvedBy:approvedBy.split(':')[1],revision:process.argv[4]};
}
function chemistry() {
  const s = validateCscaSyllabusImportPayload(require('/chemistry.json'));
  assert(s.subject==='chemistry' && s.syllabusVersion==='2025');
  return gapCodes.map(code=>{
    const t = s.topics.find(t=>t.code===code);
    assert(t && t.status==='published' && !t.previousCodes.length);
    const {title,module,examScope,allowedQuestionTypes,difficultyRange,excludedScope,status,weight} = t;
    return {code,subject:s.subject,syllabusVersion:s.syllabusVersion,title,module,examScope,allowedQuestionTypes,
      difficultyRange,excludedScope,status,weight,sourceLabel:s.sourceLabel,sourceUrl:s.sourceUrl,
      lastVerifiedAt:s.verifiedAt && new Date(s.verifiedAt)};
  });
}
async function topics(tx,pack,before) {
  const rows = await tx.cscaExamTopic.findMany({where:{code:{in:pack.codes}}});
  const exam = new Map(rows.map(t=>[t.code,t]));
  if (before) for (const t of chemistry()) {
    assert(!exam.has(t.code));
    exam.set(t.code,t);
  }
  for (const i of pack.index.values()) {
    const t = exam.get(i.topicCode);
    assert(t && t.subject===i.subject && t.syllabusVersion==='2025' && t.status==='published',i.topicCode);
  }
  return exam;
}
async function preflight(tx,pack) {
  phase = 'syllabus';
  const exam = await topics(tx,pack,true);
  phase = 'admin-validation';
  const result = await new CscaSpecialPracticeService(tx).validateAdminImport(pack.payload);
  assert(result.ok && !result.warnings.length && result.previews.length===35);
  assert(result.previews.every(p=>p.status==='draft' && p.action==='create-draft'));
  phase = 'duplicate-check';
  const prior = await tx.$queryRawUnsafe("SELECT prompt,localizations #>> '{zh,prompt}' AS zh,localizations #>> '{en,prompt}' AS en FROM special_practice_questions UNION ALL SELECT prompt,generation_metadata #>> '{localizations,zh,prompt}',generation_metadata #>> '{localizations,en,prompt}' FROM csca_questions");
  assert(!prior.some(q=>[q.prompt,q.zh,q.en].some(s=>s && pack.stems.has(norm(s)))));
  if (op==='preflight') {
    // Preview the approved rows without allocating sequence values or writing to production.
    phase = 'verification-preview';
    let topicId = (await tx.cscaExamTopic.aggregate({_max:{id:true}}))._max.id ?? 0;
    let questionId = (await tx.cscaQuestion.aggregate({_max:{id:true}}))._max.id ?? 0;
    for (const code of gapCodes) exam.get(code).id = ++topicId;
    const direct = verificationRows(pack,exam,publicationScope(false)).map(q=>({
      ...q,id:++questionId,version:1,sourceQuestionId:null,qualityMetric:null,blueprint:null
    }));
    await verifyInventory(tx,exam,direct,true);
  }
}
function publicationScope(rehearsal) {
  return {engineeringTestOnly:rehearsal,formalPublicationAllowed:!rehearsal,
    studentPublicationAllowed:!rehearsal,releaseBatch:digest};
}
function verificationRows(pack,exam,scope) {
  return pack.verification.map(i=>{
    const t = exam.get(i.topicCode);
    assert.equal(i.reviewMetadata.publicationScope,'independent_verification');
    return {subject:t.subject,topicId:t.id,sourceType:'manual',designedDifficulty:i.designedDifficulty,
      syllabusVersion:t.syllabusVersion,questionType:'single-choice',...i.localizations.zh,
      knowledgeTags:[t.code,t.title],optionMetadata:i.optionMetadata,reviewMetadata:{...i.reviewMetadata,...scope},
      status:'approved',generationMetadata:{batch:digest,key:i.key,taskFamily:i.skill,
        targetUseCase:'independent_verification',localizations:i.localizations}};
  });
}
async function insert(tx,pack,decision) {
  phase = 'insert';
  assert.equal((await tx.cscaExamTopic.createMany({data:chemistry()})).count,2);
  const exam = await topics(tx,pack,false);
  const topicIds = [];
  const scope = publicationScope(decision.rehearsal);
  for (const {questions,...topic} of pack.payload.topics) {
    const {id} = await tx.specialPracticeTopic.create({data:{...topic,status:'published'}});
    topicIds.push(id);
    for (const q of questions) Object.assign(q.localizations._candidateBatch,scope);
    await tx.specialPracticeQuestion.createMany({data:questions.map(q=>({...q,topicId:id,status:'published'}))});
  }
  const special = await tx.specialPracticeQuestion.findMany({where:{topicId:{in:topicIds}},orderBy});
  const mappings = special.map(q=>({sourceType:'special_practice_question',sourceId:q.id,
    topicId:exam.get(q.localizations._candidateBatch.topicCode).id}));
  assert.equal((await tx.cscaTopicMapping.createMany({data:mappings})).count,481);
  const direct = verificationRows(pack,exam,scope);
  assert.equal((await tx.cscaQuestion.createMany({data:direct})).count,441);
  const rows = await tx.cscaQuestion.findMany({where:{generationMetadata:{path:['batch'],equals:digest}},orderBy,select:{id:true}});
  return {decision,topicIds,specialIds:ids(special),directIds:ids(rows),gapIds:gapCodes.map(code=>exam.get(code).id)};
}

async function inspect(tx,pack,ledger) {
  phase = 'read-back';
  const exam = await topics(tx,pack,false);
  const {topicIds,specialIds,directIds,gapIds} = ledger;
  assert.deepEqual(gapIds,gapCodes.map(code=>exam.get(code).id));
  const groups = await tx.specialPracticeTopic.findMany({where:{id:{in:topicIds}},orderBy});
  const special = await tx.specialPracticeQuestion.findMany({where:{topicId:{in:topicIds}},orderBy});
  const direct = await tx.cscaQuestion.findMany({where:{generationMetadata:{path:['batch'],equals:digest}},orderBy});
  const mappings = await tx.cscaTopicMapping.findMany({where:{sourceType:'special_practice_question',sourceId:{in:specialIds}}});
  assert.deepEqual([groups.length,special.length,direct.length,mappings.length],[35,481,441,481]);
  assert.deepEqual(ids(special),specialIds);
  assert.deepEqual(ids(direct),directIds);
  assert.deepEqual(groups.map(g=>g.slug),pack.payload.topics.map(t=>t.slug));
  assert(groups.every(g=>g.status==='published'));
  const pending = new Map(pack.index);
  for (const q of [...special,...direct]) {
    const loc = q.localizations ?? q.generationMetadata.localizations;
    const meta = loc._candidateBatch ?? q.generationMetadata;
    const i = pending.get(meta.key);
    assert(i && (meta.digest ?? meta.batch)===digest);
    assert.equal(fingerprint({zh:loc.zh,en:loc.en}),i.bilingualContentSha256);
    for (const k of ['prompt','options','correctAnswer','explanation']) assert.deepEqual(q[k],loc.zh[k]);
    const t = exam.get(i.topicCode);
    if (q.localizations) {
      assert.equal(q.status,'published');
      assert.equal(isOrdinaryPracticeOnlyQuestion(q),i.role==='ordinary_practice_followup');
      assert(mappings.some(m=>m.sourceId===q.id && m.topicId===t.id));
      const group = pack.payload.topics[topicIds.indexOf(q.topicId)];
      const original = group.questions.find(r=>r.orderNumber===q.orderNumber);
      assert.equal(original.localizations._candidateBatch.key,i.key);
      assert.equal(q.difficulty,original.difficulty);
    } else {
      assert(q.status==='approved' && q.topicId===t.id && q.subject===i.subject && isReservedForVerification(q));
      assert.equal(q.designedDifficulty,i.designedDifficulty);
      assert.equal(q.reviewMetadata.sourceRevisionId,i.reviewMetadata.sourceRevisionId);
    }
    pending.delete(meta.key);
  }
  assert.equal(pending.size,0);
  return {exam,direct};
}

// A legitimate older item can rank before the new batch. Check every new ID and
// version in the full eligible pool, without replacing a missing ID with a legacy one.
async function verifyInventory(tx,exam,direct,preview=false) {
  const released = new Set(ids(direct));
  assert.equal(released.size,441);
  assert.equal(exam.size,47);
  const legacyInFirst = {zh:0,en:0};
  const empty = {findMany:async()=>[]};
  for (const t of exam.values()) {
    const batch = direct.filter(q=>q.topicId===t.id);
    const expected = new Map(batch.map(q=>[q.id,q.version]));
    phase = 'verification-' + t.code;
    assert.equal(expected.size,['M-GEO-002','M-ALG-001'].includes(t.code) ? 18 : 9);
    const provider = new AdaptiveQuestionProviderService({
      cscaQuestionExposure:empty,assessmentItemExposure:empty,learningEvidenceEvent:empty,
      cscaExamTopic:preview ? {findFirst:async ({where})=>{
        assert.equal(where.id,t.id);
        assert.equal(where.status,t.status);
        return t;
      }} : tx.cscaExamTopic,
      cscaQuestion:preview ? {findMany:async args=>[
        ...await tx.cscaQuestion.findMany(args),...batch.map(q=>({...q,topic:t}))
      ]} : tx.cscaQuestion
    });
    for (const lang of languages) {
      phase = 'verification-' + t.code + '-' + lang;
      const picked = await provider.pickIndependentVerificationQuestions(2147483646,t.id,
        Number.MAX_SAFE_INTEGER,[],{requireEnglish:lang==='en'});
      assert(picked.every(r=>r.questionSource==='csca_question' && r.topicId===t.id && r.topicCode===t.code));
      assert.equal(new Set(picked.map(r=>r.questionId)).size,picked.length);
      const found = picked.filter(r=>released.has(r.questionId));
      assert.deepEqual(new Map(found.map(r=>[r.questionId,r.questionVersion])),expected);
      legacyInFirst[lang] += picked.slice(0,expected.size).filter(r=>!released.has(r.questionId)).length;
    }
  }
  console.log(preview?'VERIFICATION_PREVIEW_OK':'VERIFICATION_OK',JSON.stringify({topics:47,zh:441,en:441,legacyInFirst}));
}

// Exercise the compiled planner/provider against real rows with in-memory exposures only.
// The probe cannot change a student's history, create a user or start a generation job.
async function inventory(tx,pack,ledger) {
  const {exam,direct} = await inspect(tx,pack,ledger);
  await verifyInventory(tx,exam,direct);
  let seen = [];
  const memory = {
    cscaExamTopic:tx.cscaExamTopic, cscaTopicMapping:tx.cscaTopicMapping, cscaQuestion:tx.cscaQuestion,
    specialPracticeQuestion:tx.specialPracticeQuestion,
    cscaQuestionExposure:{findMany:async()=>seen.map(r=>({source:ADAPTIVE_EXPOSURE_SOURCE+':'+r.questionSource,
      questionId:r.questionId,seenCount:1}))},
    assessmentItemExposure:{findMany:async()=>[]}, learningEvidenceEvent:{findMany:async()=>[]},
    cscaAdaptiveInventoryEvent:{create:async()=>{},createMany:async()=>{}},
    $queryRaw:async parts=>{
      assert.match(parts[0],/SELECT q.prompt FROM special_practice_questions/);
      return seen.filter(q=>q.questionSource==='special_practice').map(q=>({prompt:q.prompt}));
    }
  };
  const provider = new AdaptiveQuestionProviderService(memory);
  const fresh = 2147483646;
  // Legacy practice entries use v1. The counterpart map below limits them to one-to-one aliases.
  const active = await tx.cscaExamTopic.findMany({where:{status:'published'}});
  const pool = new Map();
  async function remember(refs,unique) {
    const absent = source=>refs.filter(r=>r.questionSource===source && !pool.has(source+r.questionId)).map(r=>r.questionId);
    const sp = absent('special_practice'), direct = absent('csca_question');
    if (sp.length) for (const q of await tx.specialPracticeQuestion.findMany({where:{id:{in:sp}}})) pool.set('special_practice'+q.id,q);
    if (direct.length) for (const q of await tx.cscaQuestion.findMany({where:{id:{in:direct}}})) pool.set('csca_question'+q.id,q);
    for (const r of refs) {
      const q = pool.get(r.questionSource+r.questionId);
      const loc = q.localizations ?? q.generationMetadata?.localizations;
      assert(!isReservedForVerification(q) && hasMathEnglishContent(q,loc));
      const keys = [r.questionSource+q.id,'text:'+norm(legacyStem(q.prompt) ?? q.prompt),'text:'+norm(loc.en.prompt)];
      for (const key of keys) { assert(!unique.has(key)); unique.add(key); }
      seen.push({...r,prompt:q.prompt});
    }
  }
  let groups = 0;
  for (const subject of ['physics','chemistry']) for (const lang of languages) {
    phase = 'diagnostic-'+subject+'-'+lang;
    seen = [];
    const opts = {requireEnglish:lang==='en',fullScan:true};
    const plan = await new AdaptivePlannerService(tx).planDiagnosticRound(subject,20);
    const diag = await provider.pickQuestions(fresh,plan.plannedTopics,20,undefined,{...opts,initialDiagnostic:true,excludeGenerated:true});
    assert.equal(diag.length,20);
    const start = new Set();
    await remember(diag,start);
    const first = [...seen];
    const targets = active.filter(t=>t.subject===subject && (exam.has(t.code) || exam.has(scienceCounterpart(t.code))));
    for (const t of targets) {
      phase = 'practice-'+t.code+'-'+lang;
      const unique = new Set(start);
      seen = [...first];
      const focus = [{topicId:t.id,title:t.title,module:t.module,code:t.code,reason:'capacity'}];
      for (let n=0;n<3;n++) {
        const batch = await provider.pickQuestions(fresh,focus,5,undefined,opts);
        assert(batch.length===5 && batch.every(r=>r.topicId===t.id));
        await remember(batch,unique);
      }
      groups++;
    }
  }
  assert.equal(groups,134);
  console.log('CAPACITY_OK 441 verification, 4 diagnostics, 134 bilingual routes x 3 x 5');
}

async function withdraw(tx,pack,ledger) {
  const {direct} = await inspect(tx,pack,ledger);
  const {topicIds,specialIds,directIds} = ledger;
  const where = {OR:[{questionSource:'special_practice',questionId:{in:specialIds}},
    {questionSource:'csca_question',questionId:{in:directIds}}]};
  const refs = await tx.cscaAdaptiveRoundItem.findMany({where,select:{questionSource:true,questionId:true,round:{select:{submittedAt:true}}}});
  const sessions = await tx.specialPracticeSession.findMany({where:{topicId:{in:topicIds}},select:{completedAt:true}});
  phase = 'active-student-session';
  assert(refs.every(r=>r.round.submittedAt) && sessions.every(s=>s.completedAt));
  phase = 'archive';
  const cited = new Set(refs.filter(r=>r.questionSource==='csca_question').map(r=>r.questionId));
  for (const q of direct.filter(q=>cited.has(q.id))) {
    const retainedForHistory = {version:q.version,contentHash:questionContentHash(q)};
    await tx.cscaQuestion.update({where:{id:q.id},data:{reviewMetadata:{...q.reviewMetadata,retainedForHistory}}});
  }
  const archiveRows = async (table,list,status) => {
    const result = await table.updateMany({where:{id:{in:list},status},data:{status:'archived'}});
    assert.equal(result.count,list.length);
  };
  await archiveRows(tx.cscaQuestion,directIds,'approved');
  await archiveRows(tx.specialPracticeQuestion,specialIds,'published');
  await archiveRows(tx.specialPracticeTopic,topicIds,'published');
  // Keep additive syllabus rows and all IDs, mappings and history. Never rewind sequences.
  const used = Boolean(refs.length || sessions.length);
  await tx.adminAuditLog.create({data:{...audit,action:'withdrawn',after:{...ledger,used}}});
  return used ? 'WITHDRAWN_KEEP_COMPATIBLE' : 'WITHDRAWN_UNUSED';
}
async function main() {
  assert(['preflight','apply','check','withdraw'].includes(op));
  const pack = load();
  const answer = await db.$transaction(async tx=>{
    if (op==='preflight' || op==='check') await tx.$executeRawUnsafe('SET TRANSACTION READ ONLY');
    phase = 'identity';
    await checkTarget(tx);
    const last = await tx.adminAuditLog.findFirst({where:audit,orderBy:{id:'desc'}});
    if (op==='withdraw') {
      if (!last) return 'NOT_APPLIED';
      if (last.action==='withdrawn') return last.after.used?'WITHDRAWN_KEEP_COMPATIBLE':'WITHDRAWN_UNUSED';
      assert.equal(last.action,'published');
      return withdraw(tx,pack,last.after);
    }
    if (last) {
      assert.equal(last.action,'published');
      assert.notEqual(op,'preflight');
      await inventory(tx,pack,last.after);
      return op==='apply'?'ALREADY_APPLIED inserted=0':'P010_CHECK_OK';
    }
    assert.notEqual(op,'check');
    if (op==='preflight') {
      await preflight(tx,pack);
      return 'P010_PREFLIGHT_OK';
    }
    phase = 'signoff';
    const decision = await approval(tx);
    await preflight(tx,pack);
    const ledger = await insert(tx,pack,decision);
    await inventory(tx,pack,ledger);
    phase = 'audit';
    await tx.adminAuditLog.create({data:{...audit,action:'published',after:ledger}});
    return 'P010_APPLY_OK topics=2 groups=35 special=481 verification=441';
  },{isolationLevel:'Serializable',timeout:360000,maxWait:10000});
  console.log(answer);
}
main().catch(e=>{
  // Never log stems, Prisma invocation arguments or connection strings.
  const line = e.stack?.match(/p010-bank\.cjs:(\d+):/)?.[1];
  console.error('P010_FAILED',phase,e.code || e.name,line || '');
  process.exitCode=1;
}).finally(()=>db.$disconnect());
