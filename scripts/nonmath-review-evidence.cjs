'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
// Offline comparison against local, similarity-enabled sources only.
function screenWording(base,fresh,sourceBank,paperBase=base){
  const clean=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  function grams(text){
    const s=clean(text);
    return new Set(Array.from({length:s.length-2},(_,i)=>s.slice(i,i+3)));
  }
  function signature(q){
    return {prompt:grams(q.prompt??q.promptText),explanation:grams(q.explanation),
      options:JSON.stringify((q.options??[]).map(o=>clean(o.text??o)).sort())};
  }
  const similarity=(a,b)=>2*a.intersection(b).size/(a.size+b.size)||0;
  const sources=[],flags=[];
  for(const i of base.items)for(const lang of ['en','zh'])sources.push({id:i.key,subject:i.subject,...signature(i.localizations[lang])});
  for(const i of fresh)for(const lang of ['en','zh'])sources.push({id:i.key,subject:i.subject,...signature(i.localizations[lang])});
  const papers=new Map(paperBase.items.filter(i=>i.source.file).map(i=>[i.source.file,i.subject]));
  let paperQuestions=0;
  for(const [file,subject] of papers){
    const paper=require('../'+file);
    assert.equal(paper.document.usagePolicy.allowSimilarityCheck,true);
    for(const [idx,q] of paper.questions.entries()){
      sources.push({id:file+'#'+(idx+1),subject,...signature(q)});
      paperQuestions++;
    }
  }
  assert.equal(paperQuestions,228);
  const bank=JSON.parse(fs.readFileSync(sourceBank,'utf8'));
  for(const q of bank.questions)sources.push({id:'bank-'+q.id,subject:q.subject,...signature(q)});
  for(const i of fresh)for(const lang of ['en','zh']){
    const q=signature(i.localizations[lang]);
    for(const s of sources){
      if(s.subject!==i.subject||s.id===i.key)continue;
      const stem=similarity(q.prompt,s.prompt),exp=similarity(q.explanation,s.explanation),choices=q.options===s.options;
      assert.ok(stem<1&&exp<1,i.key+' full wording overlap with '+s.id);
      if(stem>=.45||exp>=.45||choices)flags.push({key:i.key,lang,id:s.id,stem,exp,choices});
    }
  }
  return {flags,paperQuestions,bankSize:bank.questions.length};
}

function verifyEvidence(root,pack,{requiredKeys,browserCases,expectedSample,reviewKeys=[],reviewDir='review-current'}){
  const path=require('node:path'),crypto=require('node:crypto');
  const read=file=>fs.readFileSync(path.join(root,file));
  const json=file=>JSON.parse(read(file));
  const hash=file=>crypto.createHash('sha256').update(read(file)).digest('hex');
  const http=json('followup-matrix-http.json'),ui=json('followup-sample-browser.json');
  const sessions=fs.readdirSync(root).filter(n=>/^ai-review-sessions-[a-f0-9-]+\.json$/.test(n))
    .map(json).find(s=>s.httpRunId===http.runId);
  const actual=require('./build-nonmath-diagnostic-review-pack.cjs').buildDraftImportPayload(pack);
  for(const [name,obj] of [['payload',actual.payload],['bindings',actual.manifest]]){
    const file='draft-import-'+name+'.json';
    assert.deepEqual(json('content-v3/'+file),obj);
    assert.equal(hash('content-v3/'+file),hash(reviewDir+'/'+file));
  }
  assert.equal(read(reviewDir+'/reviewed-bilingual.md').toString(),require('./build-nonmath-bilingual-review.cjs').renderBilingualReview(pack));
  assert.equal(http.contentSha256,hash('content-v3/draft-import-payload.json'));
  assert.equal(ui.binding.httpRunId,http.runId);
  assert.equal(ui.binding.frontendSha256,hash('frontend-dist/index.html'));
  assert.equal(ui.binding.backendImage,read('backend-image-id.txt').toString().trim());
  for(const result of [http,ui,sessions]){
    assert.equal(result.state,'pass');
    assert.equal(result.contentSha256??result.binding.contentSha256,http.contentSha256);
  }
  assert.equal(http.cases.length,70);
  assert.equal(sessions.cases.length,70);
  assert.equal(ui.cases.length,browserCases);
  if(expectedSample)assert.deepEqual(ui.binding.sampleTopics,[...expectedSample].sort());
  const reviewedAdaptive={};
  assert.equal(http.math143GenerationTasks,0);
  const index=new Map(http.verifiedInventory.map(r=>[r.questionId,r.key]));
  const keys=pack.items.map(i=>i.key).sort();
  assert.deepEqual([...index.values()].sort(),keys);
  const adaptive={};
  for(const lang of ['zh','en']){
    const runs=http.cases.filter(c=>c.language===lang);
    assert.deepEqual(runs.map(c=>c.topicCode).sort(),pack.capacity.map(t=>t.code).sort());
    const seen=new Set(runs.flatMap(c=>[...c.diagnosticIds,...c.firstBatchIds,...c.secondBatchIds]).map(id=>index.get(id)));
    assert.ok(requiredKeys.every(key=>seen.has(key)));
    reviewedAdaptive[lang]=reviewKeys.filter(k=>seen.has(k)).length;
    adaptive[lang]=seen.size;
    const all=sessions.cases.filter(c=>c.language===lang);
    assert.deepEqual(all.flatMap(c=>c.keys).sort(),keys);
    assert.ok(all.every(c=>c.correct===c.keys.length));
    for(const width of [393,1440]){
      const sample=ui.cases.filter(c=>c.language===lang&&c.width===width);
      assert.deepEqual(sample.map(c=>c.topicCode).sort(),ui.binding.sampleTopics);
      assert.ok(sample.every(c=>c.answeredInBrowser===30&&!c.apiMocked&&c.sizes.length===6&&c.sizes.every(s=>s.document<=width+1)));
    }
  }
  for(const c of [...http.cases,...ui.cases]){
    const expected=pack.subjects.find(s=>s.subject===c.subject).strictSlotPreview.map(q=>q.questionId);
    assert.deepEqual(c.diagnosticIds.map(id=>index.get(id)).sort(),expected.sort());
    assert.equal(c.firstBatchIds.length,5);
    assert.equal(c.secondBatchIds.length,5);
    assert.equal(new Set([...c.diagnosticIds,...c.firstBatchIds,...c.secondBatchIds]).size,30);
    for(const id of [...c.firstBatchIds,...c.secondBatchIds]){
      assert.equal(pack.items.find(i=>i.key===index.get(id)).topicCode,c.topicCode);
    }
  }
  return {http:http.cases.length,adaptive,reviewedAdaptive,ui:ui.cases.length,submitted:sessions.cases.reduce((sum,c)=>sum+c.correct,0),
    checks:ui.cases.flatMap(c=>c.sizes).length,contentSha256:http.contentSha256};
}

module.exports={screenWording,verifyEvidence};
