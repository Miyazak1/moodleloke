'use strict';
// Offline evidence checker. Does not connect to any database or service.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {createHash}=require('node:crypto');

const {acceptanceSize}=require('./nonmath-acceptance-size.cjs');
const {buildDraftImportPayload}=require('./build-nonmath-diagnostic-review-pack.cjs');
const {matchDistractor}=require('./nonmath-practice-distractors.cjs');
const {sha256}=require('./csca-subject-practice-source-corpus-translation-work-pack.cjs');
const arg=k=>process.argv.find(a=>a.startsWith('--'+k+'='))?.slice(k.length+3);
const base=arg('base'),root=arg('evidence-root');
const hash=b=>createHash('sha256').update(b).digest('hex');
function verifyThreeSets({subject,builder,verifyAnswers,sampleTopics}){
  const {expand,review}=builder;
  const chemistry=subject==='chemistry',priorSize=chemistry?492:411,size=chemistry?577:492;
  const field=subject+'ThreeSets',topicCount=chemistry?17:18;
  const freshCount=size-priorSize;
  const old=JSON.parse(fs.readFileSync(path.join(base,'reviewed-pack.json')));
  const pack=expand(base),fresh=pack.items.slice(priorSize);
  const codes=pack[field].topicCodes;
  assert.equal(acceptanceSize(old),priorSize);
  assert.equal(acceptanceSize(pack),size);
  if(!chemistry){
   const priority=expand(base,true);
   assert.equal(priority.items.length,426);
   assert.deepEqual(priority.items.slice(411).map(q=>q.bilingualContentSha256),fresh.slice(0,15).map(q=>q.bilingualContentSha256));
  }
  assert.deepEqual(pack.subjects,old.subjects);
  assert.deepEqual(pack.items.slice(0,priorSize),old.items);
  assert.equal(fresh.filter(i=>i.designedDifficulty==='medium').length,chemistry?58:71);
  const printed=fs.readFileSync(path.join(__dirname,'../docs/'+subject+'-three-sets-bilingual-20261216.md'),'utf8');
  assert.equal(hash(printed.replace(/\r\n/g,'\n').trimEnd()),hash(review(pack).trimEnd()));
  const index=new Map(pack.items.map(i=>[i.key,i]));
  const pool=pack.items.filter(i=>i.subject===subject);
  const ordinary='ordinary_practice_followup';
  assert.equal(codes.length,topicCount);
  assert.equal(pool.length,15*topicCount+26);
  assert.equal(pool.filter(q=>q.role==='primary_candidate').length,20);
  assert.equal(pool.filter(q=>q.role==='reserve').length,6);
  assert.equal(pool.filter(q=>q.role===ordinary).length,topicCount*15);
  if(chemistry){
   const {QuestionValidatorService}=require('../backend/src/ai-questioning/question-validator.service');
   const {renderPackFields}=require('./nonmath-diagnostic-review-pack-test.cjs');
   const validator=new QuestionValidatorService();
   for(const lang of ['en','zh']){
     const stems=pool.map(q=>q.localizations[lang].prompt.normalize('NFKC').replace(/[\s\p{P}]+/gu,''));
     assert.equal(new Set(stems).size,pool.length);
     const items=fresh.map(q=>({...q,body:q.localizations[lang]}));
     for(const q of items){
       const result=validator.review({subject,topicId:1,syllabusVersion:'2025',questionType:'single-choice',
         designedDifficulty:q.designedDifficulty,...q.body,knowledgeTags:[q.topicCode],optionMetadata:q.optionMetadata});
       assert.deepEqual(result.issues,[],q.key+' '+lang+' '+JSON.stringify(result.issues));
     }
     assert.equal(renderPackFields({items}),freshCount*6);
   }
   console.log('PASS bilingual validation and rendering of',freshCount*12,'fields');
  }
  for(const topicCode of codes){
   const questions=pool.filter(q=>q.topicCode===topicCode&&q.role===ordinary);
   assert.equal(questions.length,15);
   const stats=pack.capacity.find(t=>t.code===topicCode);
   const available=pool.filter(q=>q.topicCode===topicCode&&q.role!=='primary_candidate');
   assert.equal(stats.freshAfterDiagnostic,available.length);
   assert.equal(stats.ordinaryFollowups,questions.length);
   if(chemistry){
     assert.equal(stats.threeSetAdditions,5);
     assert.ok(questions.filter(q=>q.designedDifficulty==='medium').length>=3);
   }else for(const lang of ['en','zh']){
     const unique=q=>q.localizations[lang].prompt.normalize('NFKC').replace(/\s/g,'');
     const all=pool.filter(q=>q.topicCode===topicCode);
     assert.equal(new Set(all.map(unique)).size,all.length);
   }
  }
  const {payload,manifest}=buildDraftImportPayload(pack);
  assert.doesNotMatch(JSON.stringify(payload),/"(?:optionMetadata|distractorIntent|misconceptions|misconceptionTags)"\s*:/);
  assert.ok(payload.topics.every(t=>t.status==='draft'&&t.questions.every(q=>q.status==='draft')));
  const tested=new Set();
  // Independent calculations and qualitative conclusions, compared by option text in both languages.
  function check(n,zh,en=zh){
   const i=fresh[n-1];
   assert.ok(i.bilingualChecks.protectedNotationExact&&i.existingValidator.status==='passed');
   assert.ok(!i.studentPublicationAllowed&&!i.formalPublicationAllowed&&!i.humanReviewCompleted&&!i.studentCalibrated);
   for(const [language,expected] of Object.entries({zh,en})){
     const q=i.localizations[language];
     assert.deepEqual(q.options.filter(o=>o.text===String(expected)).map(o=>o.id),[q.correctAnswer],i.key+' '+language);
     for(const o of q.options){
       const d=matchDistractor(index,{key:i.key,bilingualContentSha256:i.bilingualContentSha256,language,selected:o.id});
       assert.equal(Boolean(d),o.id!==q.correctAnswer);
       if(d)assert.equal(d.text,o.text);
     }
   }
   tested.add(n);
  }
  verifyAnswers(check);
  assert.equal(tested.size,freshCount);
  console.log('PASS',subject,topicCount,'x 15 ordinary items,',freshCount,'bilingual answers and',freshCount*3,'distractors');
  if(root){
   const file=name=>fs.readFileSync(path.join(root,name));
   const read=name=>JSON.parse(file(name+'.json'));
   const snap=read('content-v3/reviewed-pack');
   for(const [n,q] of fresh.entries()){
     const result=snap.items[priorSize+n].existingValidator;
     assert.equal(new Date(result.checkedAt).toISOString(),result.checkedAt);
     result.checkedAt=q.existingValidator.checkedAt;
   }
   assert.equal(hash(JSON.stringify(snap)),hash(JSON.stringify(pack)));
   const checks=read('content-v3/'+subject+'-three-sets-checks');
   assert.deepEqual(checks.screening,{flags:[],paperQuestions:228,bankSize:273});
   assert.equal(checks.formalPublicationAllowed,false);
   assert.equal(checks.unchanged,priorSize);
   assert.equal(checks.contentSha256,sha256(payload));
   assert.equal(checks.rowsSha256,pack[field].rowsSha256);
   verifyJourneyEvidence({pack,payload,manifest,sampleTopics,subject});
  }
}

// Use the same checks for both additive inventories and edits within an existing inventory.
function verifyJourneyEvidence({pack,payload,manifest,sampleTopics,subject}){
   const file=name=>fs.readFileSync(path.join(root,name));
   const read=name=>JSON.parse(file(name+'.json'));
   const chemistry=subject==='chemistry',size=acceptanceSize(pack);
   const field=subject+'ThreeSets',topicCount=chemistry?17:18;
   const index=new Map(pack.items.map(i=>[i.key,i]));
   const codes=pack[field].topicCodes;
   const fresh=pack[field].keys.map(key=>index.get(key));
   const freshCount=fresh.length;
   const ordinary='ordinary_practice_followup';
   const contentSha=hash(file('content-v3/draft-import-payload.json'));
   assert.equal(contentSha,hash(JSON.stringify(payload,null,2)));
   assert.equal(hash(file('content-v3/draft-import-bindings.json')),hash(JSON.stringify(manifest,null,2)));
   const h=read('followup-matrix-http');
   assert.equal(h.contentSha256,contentSha);
   assert.equal(h.formalContentApproved,false);
   assert.equal(h.state,'pass',h.error);
   assert.equal(h.cases.length,70);
   assert.equal(h.candidateCount,size);
   assert.equal(h.math143GenerationTasks,0);
   const byId=new Map(h.verifiedInventory.map(r=>{
     assert.equal(index.get(r.key).topicCode,r.topicCode);
     return [r.questionId,index.get(r.key)];
   }));
   assert.equal(byId.size,size);
   assert.equal(new Set(byId.values()).size,size);
   function proof(name){
     const r=read(name);
     assert.equal(r.state,'pass',r.error);
     assert.equal(r.httpRunId,h.runId);
     assert.equal(r.contentSha256,contentSha);
     return r;
   }
   function matrix(rows){
     const seen=new Set(rows.map(c=>c.topicCode+'/'+c.language));
     assert.equal(rows.length,topicCount*2);
     for(const code of codes)for(const lang of ['zh','en'])assert.ok(seen.has(code+'/'+lang));
   }
   function journey(c){
     const expected=c.topicCode.startsWith('P-')?'physics':'chemistry';
     const batches=[c.firstBatchIds,c.secondBatchIds,c.thirdBatchIds];
     assert.deepEqual(batches.map(batch=>batch.length),[5,5,5]);
     const practice=batches.flat(),all=c.diagnosticIds.concat(practice);
     assert.equal(all.length,35);
     assert.equal(new Set(all).size,35);
     const stems=all.map(id=>byId.get(id).localizations[c.language].prompt.normalize('NFKC').replace(/\s/g,''));
     assert.equal(new Set(stems).size,35);
     const diag=c.diagnosticIds.map(id=>byId.get(id));
     const focusCount=diag.filter(q=>q.topicCode===c.topicCode).length;
     assert.ok(focusCount>0);
     if(c.summary)assert.equal(c.summary.correctCount,20-focusCount);
     if(c.diagnosticCorrect!==undefined)assert.equal(c.diagnosticCorrect,20-focusCount);
     if(c.diagnostic){
       for(const q of c.diagnostic){
         assert.equal(q.isCorrect,byId.get(q.id).topicCode!==c.topicCode);
       }
     }
     assert.equal(new Set(diag.map(q=>q.topicCode)).size,expected==='physics'?18:17);
     assert.deepEqual(['basic','medium','hard'].map(d=>diag.filter(q=>q.designedDifficulty===d).length),[4,8,8]);
     for(const q of diag)assert.ok(q.role==='primary_candidate'&&q.subject===expected);
     for(const id of practice){
       const q=byId.get(id);
       assert.equal(q.topicCode,c.topicCode);
       assert.ok(q.role===ordinary||q.role==='reserve');
     }
     return practice;
   }
   const main=h.cases.filter(c=>c.subject===subject);
   matrix(main);
   if(chemistry) {
     const other=h.cases.filter(c=>c.subject==='physics');
     assert.equal(other.length,36);
     for(const code of pack.physicsThreeSets.topicCodes){
       for(const language of ['zh','en'])assert.ok(other.some(c=>c.topicCode===code&&c.language===language));
     }
   }
   for(const c of chemistry?h.cases:main){
     assert.equal(c.coverage.coveredCount,c.subject==='physics'?18:17);
     assert.equal(c.summary.total,20);
     assert.equal(new Set([c.diagnosticRoundId,c.practiceRoundId,c.nextRoundId,c.thirdRoundId]).size,4);
     for(const result of [c.practiceSummary,c.nextSummary,c.thirdSummary]){
       assert.equal(result.correctCount,5);
       assert.equal(result.total,5);
     }
     journey(c);
   }
   console.log('PASS',main.length,'bilingual',subject,'runs with 20 + 5 + 5 + 5 distinct items, plus',70-main.length,'regressions');
   const mixed=proof(subject+'-default-batch');
   matrix(mixed.cases);
   assert.equal(mixed.formalContentApproved,false);
   const ids=list=>list.map(q=>q.id);
   for(const c of mixed.cases){
     journey({...c,diagnosticIds:ids(c.diagnostic),firstBatchIds:ids(c.first),secondBatchIds:ids(c.second),thirdBatchIds:ids(c.third)});
     assert.deepEqual(c.reusedIds,[]);
     assert.deepEqual(c.newKeys,c.third.map(q=>byId.get(q.id)).filter(i=>fresh.includes(i)).map(i=>i.key));
     assert.equal(c.recordedNewPracticeCount,15);
     assert.deepEqual(c.freshIds,ids(c.third));
     for(const b of [c.first,c.second,c.third]){
       assert.equal(b.filter(q=>q.isCorrect).length,2);
       for(const q of b){
         const item=byId.get(q.id);
         assert.equal(q.isCorrect,q.selectedAnswer===item.localizations[c.language].correctAnswer);
         assert.equal(Boolean(matchDistractor(index,{key:item.key,bilingualContentSha256:item.bilingualContentSha256,
           language:c.language,selected:q.selectedAnswer})),!q.isCorrect);
       }
     }
   }
   console.log('PASS',mixed.cases.length,'additional mixed-answer journeys and',mixed.cases.length*9,'practice mistakes checked');
   const a=proof('all-options');
   assert.equal(a.formalPublicationAllowed,false);
   assert.equal(a.cases.length,280);
   const submissions=new Set();
   let correct=0,wrong=0,newWrong=0;
   for(const c of a.cases){
     assert.ok(['zh','en'].includes(c.language));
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
   assert.deepEqual([submissions.size,correct,wrong,newWrong],[size*8,size*2,size*6,freshCount*6]);
   console.log('PASS',submissions.size,'submissions,',wrong,'distractor lookups and',correct,'correct answers');
   const e=proof('scope-extra-batches');
   assert.equal(e.formalPublicationAllowed,false);
   assert.equal(e.cases.length,20);
   for(const language of ['en','zh']){
     const selected=new Set(),loaded=new Set();
     const rows=h.cases.filter(c=>c.language===language);
     assert.equal(rows.length,35);
     for(const c of rows){
       const extra=e.cases.find(x=>x.language===language&&x.topicCode===c.topicCode);
       if(extra){
         assert.equal(extra.previousRoundId,c.thirdRoundId??c.nextRoundId);
         assert.notEqual(extra.roundId,extra.previousRoundId);
         assert.equal(extra.ids.length,extra.correct);
         for(const id of extra.ids)assert.equal(byId.get(id).topicCode,c.topicCode);
       }
       const practice=c.firstBatchIds.concat(c.secondBatchIds,c.thirdBatchIds??[]);
       if(c.subject===subject)for(const id of practice)selected.add(id);
       const all=c.diagnosticIds.concat(practice,extra?.ids??[]);
       assert.equal(new Set(all).size,all.length);
       for(const id of all)loaded.add(id);
     }
     assert.equal(loaded.size,size);
     assert.equal([...loaded].filter(id=>fresh.includes(byId.get(id))).length,freshCount);
     assert.equal(selected.size,topicCount*15);
     assert.equal([...selected].filter(id=>fresh.includes(byId.get(id))).length,freshCount-6);
     assert.equal([...selected].filter(id=>byId.get(id).role==='reserve').length,6);
   }
   console.log('PASS remainder batches cover all',size,'distinct items in each language');
   const ui=read('followup-sample-browser');
   assert.equal(ui.state,'pass',ui.error);
   assert.equal(ui.formalContentApproved,false);
   assert.equal(ui.binding.httpRunId,h.runId);
   assert.equal(ui.binding.fixtureRunId,read('browser-fixtures-meta').runId);
   assert.equal(ui.binding.contentSha256,contentSha);
   assert.equal(ui.binding.backendImage,file('backend-image-id.txt').toString().trim());
   assert.equal(ui.binding.frontendSha256,hash(fs.readFileSync(path.join(arg('frontend'),'index.html'))));
   assert.equal(ui.binding[field],true);
   assert.deepEqual(ui.binding.sampleTopics,[...sampleTopics].sort());
   assert.equal(ui.cases.length,sampleTopics.length*4);
   const combinations=new Set();
   for(const c of ui.cases){
     const practice=journey(c);
     combinations.add([c.topicCode,c.language,c.width].join('/'));
     assert.equal(c.apiMocked,false);
     assert.equal(c.answeredInBrowser,35);
     assert.deepEqual([c.firstCorrect,c.nextCorrect,c.thirdCorrect],[5,5,5]);
     assert.deepEqual(ids(c.positions),practice);
     for(const p of c.positions)assert.ok(p.top>=p.bar-1&&p.top+16<=p.bottom&&p.overflow<=1);
     assert.equal(c.sizes.length,8);
     for(const s of c.sizes){
       assert.equal(s.width,c.width);
       assert.ok(s.document<=c.width+1);
       assert.ok(file(c.key+'-'+s.phase+'.png').length>1000);
     }
   }
   for(const t of sampleTopics)
     for(const l of ['zh','en'])for(const w of [393,1440])assert.ok(combinations.has([t,l,w].join('/')));
   const runs=ui.cases.length;
   console.log('PASS',runs,'UI runs,',35*runs,'answers,',15*runs,'stem positions and',8*runs,'screenshots');
   return {h,byId,mixed,ui,options:a,extras:e};
}
module.exports={verifyThreeSets,verifyJourneyEvidence};
