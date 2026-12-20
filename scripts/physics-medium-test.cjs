'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const {expand,renderMediumReview}=require('./build-physics-medium.cjs');
const {acceptanceSize}=require('./nonmath-acceptance-size.cjs');
const {buildDraftImportPayload}=require('./build-nonmath-diagnostic-review-pack.cjs');
const {matchDistractor}=require('./nonmath-practice-distractors.cjs');
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const ledger=require('../docs/physics-medium-20261216.json');
const arg=k=>process.argv.find(a=>a.startsWith('--'+k+'='))?.slice(k.length+3);
const root=arg('evidence-root');
const bytes=fs.readFileSync(path.join(arg('base'),'reviewed-pack.json'));
const digest=b=>createHash('sha256').update(b).digest('hex');
assert.equal(digest(bytes),ledger.parentPackSha256);
const old=JSON.parse(bytes),pack=expand(old),fresh=pack.items.slice(401);
assert.equal(acceptanceSize(old),401);
assert.equal(acceptanceSize(pack),411);
assert.equal(pack.physicsMedium.ledgerSha256,'6bf0390770596dd68583bb3714285a3ae97c8385f092705d31bc4d48efc270be');
assert.deepEqual(pack.subjects,old.subjects);
const index=new Map(pack.items.map(i=>[i.key,i]));
const physics=pack.items.filter(i=>i.subject==='physics'&&i.role==='ordinary_practice_followup');
assert.deepEqual(['basic','medium','hard'].map(d=>physics.filter(i=>i.designedDifficulty===d).length),[147,42,0]);
assert.equal(new Set(physics.filter(i=>i.designedDifficulty==='medium').map(i=>i.topicCode)).size,18);
assert.deepEqual(pack.items.slice(0,401),old.items);
const {payload,manifest}=buildDraftImportPayload(pack);
assert.doesNotMatch(JSON.stringify(payload),/"(?:optionMetadata|distractorIntent|misconceptions|misconceptionTags)"\s*:/);
// Legacy audit envelopes carry their original source answers. New adapted entries omit that field.
for(const item of fresh)assert.doesNotMatch(JSON.stringify(item.localizations),/"originalAnswer"\s*:/);
const checked=new Set();
// Independent checks for the reviewed stems only. Never derive the expected text from the answer letter.
function answer(n,zh,en=zh){
  const i=fresh[n-1];
  assert.equal(i.key,'physics-medium-'+String(n).padStart(2,'0'));
  for(const [lang,expected] of Object.entries({en,zh})){
    const q=i.localizations[lang];
    assert.deepEqual(q.options.filter(o=>o.text===expected).map(o=>o.id),[q.correctAnswer],i.key+' '+lang);
    assert.equal(i.bilingualChecks.protectedNotationExact,true);
    for(const selected of 'ABCD'){
      const msg=matchDistractor(index,{key:i.key,bilingualContentSha256:i.bilingualContentSha256,language:lang,selected});
      assert.equal(Boolean(msg),selected!==q.correctAnswer);
      if(msg)assert.equal(msg.text,q.options.find(o=>o.id===selected).text);
    }
  }
  checked.add(n);
}
answer(1,(3*24/100/1.2).toFixed(2)+' s');
answer(2,(36*2/3*0.5)+' cm');
answer(3,'平均动能不变，分子间总势能增大','Mean kinetic energy stays constant and total potential energy increases');
const count=[3,1],mean=[1,1],total=count.map((n,i)=>n*mean[i]);
answer(4,mean.join('∶')+'，'+total.join('∶'),mean.join('∶')+', '+total.join('∶'));
const phases=[500,600].map(w=>Math.cos(2*Math.PI*1500/w));
assert.ok(phases[0]>.999&&phases[1]<-.999);
answer(5,'先亮，后暗','Bright, then dark');
const slit=[[650,'0.20'],[450,'0.15'],[540,'0.09'],[400,'0.08']].sort((a,b)=>b[0]/b[1]-a[0]/a[1]);
assert.ok(slit[0][0]/slit[0][1]>slit[1][0]/slit[1][1]);
const [w,d]=slit[0];
answer(6,'波长 '+w+' nm，缝宽 '+d+' mm','Wavelength '+w+' nm, slit width '+d+' mm');
answer(7,1240/(4-1.5)+' nm');
answer(8,((2.1-1.5*0.6)/(1.5-1)).toFixed(1)+' eV');
const levels=[0,2,4,6];
answer(9,String(new Set(levels.flatMap(e=>levels.filter(f=>f<e).map(f=>e-f))).size));
answer(10,(1240*(1/310-1/496)).toFixed(1)+' eV');
assert.equal(checked.size,10);
const review=fs.readFileSync(path.join(__dirname,'../docs/physics-medium-bilingual-20261216.md'),'utf8');
assert.equal(digest(review.replace(/\r\n/g,'\n').trimEnd()),digest(renderMediumReview(fresh).trimEnd()));
for(const mutate of [
 r=>r.items.pop(),r=>r.formalPublicationAllowed=true,r=>r.scope='diagnostic',
 r=>r.items[0].zh[0]+=' 99 cm',r=>r.items[0].answer='A',r=>r.items[0].sources=['missing'],
 r=>r.items[1].en=structuredClone(r.items[0].en),r=>r.items[0].misconceptions.D='',
 r=>r.sources.waves.license='https://creativecommons.org/licenses/by-nd/3.0/'
]){
  const bad=structuredClone(ledger);mutate(bad);assert.throws(()=>expand(old,bad));
}
console.log('PASS unchanged baseline, sources, ten bilingual answer checks, 30 distractors and 9 negative cases');
if(root){
  const file=name=>fs.readFileSync(path.join(root,name));
  const read=name=>JSON.parse(file(name+'.json'));
  const content='content-v3/';
  // Only the wall-clock validation time of the ten freshly recomputed reviews can change.
  const snapshot=read(content+'reviewed-pack');
  for(const [n,item] of fresh.entries()){
    const stamp=snapshot.items[n+401].existingValidator.checkedAt;
    assert.equal(new Date(stamp).toISOString(),stamp);
    snapshot.items[n+401].existingValidator.checkedAt=item.existingValidator.checkedAt;
  }
  assert.equal(digest(JSON.stringify(snapshot)),digest(JSON.stringify(pack)));
  for(const [name,data] of [['draft-import-payload',payload],['draft-import-bindings',manifest]]){
    assert.equal(digest(file(content+name+'.json')),digest(JSON.stringify(data,null,2)),name+' has changed');
  }
  const checks=read(content+'physics-medium-checks');
  assert.equal(checks.contentSha256,sha256(payload));
  assert.equal(checks.formalPublicationAllowed,false);
  assert.equal(checks.unchanged,401);
  assert.deepEqual(checks.screening,{flags:[],paperQuestions:228,bankSize:273});
  const h=read('followup-matrix-http'),a=read('all-options'),e=read('scope-extra-batches');
  assert.equal(h.contentSha256,digest(file(content+'draft-import-payload.json')));
  assert.equal(h.state,'pass');
  assert.equal(h.candidateCount,411);
  assert.equal(h.math143GenerationTasks,0);
  assert.equal(h.formalContentApproved,false);
  for(const r of [a,e]){
    assert.equal(r.state,'pass');
    assert.equal(r.httpRunId,h.runId);
    assert.equal(r.contentSha256,h.contentSha256);
    assert.equal(r.formalPublicationAllowed,false);
  }
  const byId=new Map(h.verifiedInventory.map(r=>{
    const item=index.get(r.key);
    assert.equal(item.topicCode,r.topicCode);
    return [r.questionId,item];
  }));
  assert.equal(byId.size,411);
  assert.equal(new Set(byId.values()).size,411);
  const submissions=new Set();
  let correct=0,wrong=0,newWrong=0;
  assert.equal(a.cases.length,280);
  for(const c of a.cases){
    assert.ok(['en','zh'].includes(c.language));
    assert.equal(c.results.length,c.keys.length);
    assert.equal(c.correct,c.results.filter(q=>q.isCorrect).length);
    for(const [n,q] of c.results.entries()){
      const item=byId.get(q.id);
      assert.equal(c.keys[n],item.key);
      assert.equal(q.selected,c.choice);
      assert.match(q.selected,/^[ABCD]$/);
      assert.equal(q.isCorrect,item.localizations[c.language].correctAnswer===q.selected);
      const msg=matchDistractor(index,{key:item.key,bilingualContentSha256:item.bilingualContentSha256,
        language:c.language,selected:q.selected});
      assert.equal(!!msg,!q.isCorrect);
      if(msg){
        wrong++;
        if(fresh.includes(item))newWrong++;
        assert.equal(msg.text,item.localizations[c.language].options.find(o=>o.id===q.selected).text);
      }else correct++;
      submissions.add([q.id,c.language,q.selected].join('/'));
    }
  }
  assert.deepEqual([submissions.size,correct,wrong,newWrong],[3288,822,2466,60]);
  assert.equal(h.cases.length,70);
  assert.equal(e.cases.length,26);
  assert.equal(e.cases.flatMap(c=>c.ids).length,42);
  function checkBatches(c,additional=[]){
    assert.deepEqual([c.diagnosticIds.length,c.firstBatchIds.length,c.secondBatchIds.length],[20,5,5]);
    const followups=c.firstBatchIds.concat(c.secondBatchIds,additional);
    for(const id of c.diagnosticIds){
      assert.equal(byId.get(id).role,'primary_candidate');
      assert.equal(byId.get(id).subject,c.subject);
    }
    for(const id of followups){
      assert.equal(byId.get(id).topicCode,c.topicCode);
      assert.notEqual(byId.get(id).role,'primary_candidate');
    }
    const all=[...c.diagnosticIds,...followups];
    assert.equal(new Set(all).size,all.length);
    return all;
  }
  for(const lang of ['zh','en']){
    const loaded=new Set(),extraIds=new Set();
    const rows=h.cases.filter(c=>c.language===lang);
    assert.equal(new Set(rows.map(c=>c.topicCode)).size,35);
    for(const c of rows){
      const extra=e.cases.find(x=>x.language===lang&&x.topicCode===c.topicCode);
      if(extra){
        assert.equal(extra.previousRoundId,c.nextRoundId);
        assert.notEqual(extra.roundId,c.nextRoundId);
        assert.equal(extra.correct,extra.ids.length);
        for(const id of extra.ids)extraIds.add(id);
      }
      for(const id of checkBatches(c,extra?.ids))loaded.add(id);
    }
    assert.equal(loaded.size,411);
    assert.equal(extraIds.size,21);
    assert.equal([...extraIds].filter(id=>fresh.includes(byId.get(id))).length,10);
  }
  console.log('PASS 3288 bilingual selections, 2466 wrong choices mapped, 70 two-batch runs + 26 extra batches');
  const regular=read('physics-default-batch');
  assert.equal(regular.httpRunId,h.runId);
  assert.equal(regular.contentSha256,h.contentSha256);
  assert.equal(regular.formalContentApproved,false);
  assert.equal(regular.state,'pass');
  assert.equal(regular.cases.length,10);
  const observed=new Set();
  for(const c of regular.cases){
    assert.ok(['en','zh'].includes(c.language));
    assert.ok(pack.physicsMedium.topicCodes.includes(c.topicCode));
    observed.add(c.topicCode+'/'+c.language);
    const ids=items=>items.map(x=>x.id);
    const previous=new Set(checkBatches({subject:'physics',topicCode:c.topicCode,
      diagnosticIds:ids(c.diagnostic),firstBatchIds:ids(c.first),secondBatchIds:ids(c.second)}));
    for(const batch of [c.first,c.second,c.third]){
      assert.equal(batch.length,5);
      assert.equal(new Set(ids(batch)).size,5);
      assert.equal(batch.filter(q=>q.isCorrect).length,2);
      for(const q of batch){
        const item=byId.get(q.id);
        assert.equal(item.topicCode,c.topicCode);
        assert.equal(q.isCorrect,q.selectedAnswer===item.localizations[c.language].correctAnswer);
      }
    }
    assert.deepEqual(c.reusedIds,ids(c.third).filter(id=>previous.has(id)));
    assert.equal(c.reusedIds.filter(id=>ids(c.diagnostic).includes(id)).length,1);
    assert.deepEqual(c.freshIds,ids(c.third).filter(id=>!previous.has(id)));
    assert.equal(c.recordedNewPracticeCount,10+c.freshIds.length);
    const newKeys=c.freshIds.map(id=>byId.get(id).key).filter(k=>pack.physicsMedium.keys.includes(k));
    assert.deepEqual(c.newKeys,newKeys);
    assert.equal(newKeys.length,2);
    assert.equal(c.freshIds.length,c.topicCode==='P-MECH-006'?3:2);
  }
  assert.equal(observed.size,10);
  console.log('PASS default batch sizes: 10 mixed-answer journeys, 22 unseen and 28 previously seen in the third batch');
  const ui=read('followup-sample-browser');
  assert.equal(ui.state,'pass',ui.error);
  assert.equal(ui.formalContentApproved,false);
  assert.equal(ui.binding.httpRunId,h.runId);
  assert.equal(ui.binding.fixtureRunId,read('browser-fixtures-meta').runId);
  assert.equal(ui.binding.contentSha256,h.contentSha256);
  assert.equal(ui.binding.backendImage,file('backend-image-id.txt').toString().trim());
  assert.equal(ui.binding.frontendSha256,digest(file('../frontend-agent-dist/index.html')));
  assert.equal(ui.cases.length,20);
  const screens=new Set();
  for(const c of ui.cases){
    assert.ok(['zh','en'].includes(c.language));
    assert.ok([393,1440].includes(c.width));
    assert.equal(c.apiMocked,false);
    assert.equal(c.answeredInBrowser,32);
    assert.equal(c.positions.length,12);
    assert.deepEqual(c.positions.slice(0,10).map(p=>p.id),c.firstBatchIds.concat(c.secondBatchIds));
    const newIds=c.positions.slice(10).map(p=>p.id);
    checkBatches(c,newIds);
    assert.deepEqual(newIds.map(id=>byId.get(id).key),c.mediumKeys);
    for(const key of c.mediumKeys){
      assert.ok(pack.physicsMedium.keys.includes(key));
      screens.add([key,c.language,c.width].join('/'));
    }
    for(const p of c.positions){
      assert.ok(p.top>=p.bar-1&&p.top+16<=p.bottom&&p.overflow<=1);
    }
    assert.equal(c.sizes.length,10);
    for(const size of c.sizes){
      assert.equal(size.width,c.width);
      assert.ok(size.document<=c.width+1);
      assert.ok(file(c.key+'-'+size.phase+'.png').length>1000);
    }
  }
  assert.equal(screens.size,40);
  console.log('PASS 20 browser cases, 640 answers, 40 new-item views, 240 prompt positions and 200 captures');
}
