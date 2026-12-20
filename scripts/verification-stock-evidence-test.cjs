'use strict';
// Offline replay of the content and recorded run invariants. Does not open a DB.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { build, review, syllabus } = require('./build-verification-stock.cjs');
const { screenWording } = require('./nonmath-review-evidence.cjs');

const arg = key => {
  const value = process.argv.find(x => x.startsWith('--' + key + '='))?.slice(key.length + 3);
  assert.ok(value, 'Missing --' + key);
  return value;
};
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const dir = arg('dir');
const third = process.argv.includes('--third');
const perTopic = third ? 9 : 6;
const runs = third ? require('../docs/verification-stock-runs-20261217.json') : {
  seed: '474b5814-0e38-407b-918b-0e23685972b0',
  measure: 'ed5f6950-56ca-4299-bd0a-cfaf54543c78',
  flow: 'd2c6cef4-2ec9-408e-8ef4-8dd26d93fcc7',
  negative: '3af8232c-77df-4d2a-b579-66fe531237ad',
  guards: '73841951-3da6-44ba-8f7b-fcf8f7a2b8ea',
  browser: 'b1b1339e-a0dd-4391-accb-6b259401fd10',
};
const { pack, prior } = build(arg('base'), false, third, true);
assert.equal(pack.contentDigest, third ? 'fe40823790eff4236b93bfcdfa5ee68261db970a6c1b1a47fc2f02c5c16d0458' : 'ef153334ce586234ab75c8707593b971adf6f9f04f64dbb31abd8f8f51f0f1e4');
const stock = file => path.join(dir, third ? 'stock-v5' : 'stock-v3', file);
// Validator execution time is expected to differ on replay. Compare everything else.
function normalized(raw) {
  const copy = JSON.parse(JSON.stringify(raw));
  for (const i of copy.items) {
    assert.ok(Number.isFinite(Date.parse(i.existingValidator.checkedAt)));
    delete i.existingValidator.checkedAt;
  }
  return copy;
}
assert.deepEqual(normalized(read(stock('verification.json'))), normalized(pack));
// Keep the historical run bound to the actual v5 bytes. The current reading
// copy contains the two subsequently approved wording clarifications.
assert.equal(fs.readFileSync(stock('review.md'),'utf8').replaceAll('\r','').trimEnd(), review(pack).trimEnd());
const current = third ? build(arg('base'), false, true).pack : pack;
if (third) {
  assert.equal(current.contentDigest, '4bf502e499c8a7db21f507236fdad36841b52d4b4790b3ba232465b41a41fa2e');
  const changed = current.items.filter((item, i) => item.bilingualContentSha256 !== pack.items[i].bilingualContentSha256);
  assert.deepEqual(changed.map(item => item.key).sort(), ['P-OPT-002-V9','P-THERM-001-V9']);
  for (const item of changed) for (const lang of ['zh','en']) {
    const old = pack.items.find(old => old.key === item.key).localizations[lang];
    assert.equal(item.localizations[lang].correctAnswer,old.correctAnswer);
    assert.deepEqual(item.localizations[lang].options,old.options);
  }
}
const readingCopy = path.join(__dirname, third ? '../docs/verification-stock-three-bilingual-20261217.md' : '../docs/verification-stock-bilingual-20261217.md');
assert.equal(fs.readFileSync(readingCopy,'utf8').replaceAll('\r','').trimEnd(), review(current).trimEnd());
const screening = screenWording(prior, pack.items, arg('bank'), read(arg('papers')));
assert.deepEqual(screening, { flags: [], bankSize: 273, paperQuestions: 228 });
assert.deepEqual(read(stock('screening.json')), screening);
const topics = new Map(syllabus.map(t => [t.code, t.subject]));
assert.equal(topics.size, 47);
for (const code of topics.keys()) {
  for (const round of (third ? [1,2,3] : [1,2])) {
    const group = pack.items.filter(i => i.topicCode === code && i.round === round);
    assert.deepEqual(group.map(i => i.designedDifficulty).sort(), ['basic', 'medium', 'medium']);
    assert.equal(new Set(group.map(i => i.skill)).size, 3);
    for (const i of group) {
      assert.equal(i.subject, topics.get(code));
      assert.equal(i.reviewMetadata.publicationScope, 'independent_verification');
      assert.equal(i.reviewMetadata.engineeringTestOnly, true);
      assert.equal(i.studentPublicationAllowed, false);
      assert.equal(i.humanReviewCompleted, false);
      assert.equal(i.formalPublicationAllowed, false);
    }
  }
}
function cases(stage, size, key=stage) {
  const run = read(path.join(dir, stage + '-' + runs[key] + '.json'));
  assert.equal(run.runId, runs[key]);
  if (third && key.startsWith('browser')) assert.equal(run.browserFixture,true);
  assert.equal(run.stage, stage);
  assert.equal(run.state, 'pass');
  assert.equal(run.isolatedAcceptanceOnly, true);
  assert.equal(run.humanReviewCompleted, false);
  assert.equal(run.formalPublicationAllowed, false);
  assert.equal(run.legacyDigest, 'd566d01d0028847bf04cf287ed4dcd0747167222e4fbc0e7cc281daade99fabf');
  if (stage !== 'seed') assert.equal(run.digest, pack.contentDigest);
  assert.equal(run.cases.length, size);
  return run.cases;
}
assert.equal(cases('seed', 35).reduce((sum, row) => sum + row.count, 0), 577);
const measured = cases('measure', 47);
assert.deepEqual(new Map(measured.map(t => [t.code, t.subject])), topics);
assert.equal(new Set(measured.flatMap(t => t.keys)).size, perTopic * topics.size);
for (const row of measured) assert.deepEqual([row.before, row.draft, row.activated, row.keys.length], [0, 0, perTopic, perTopic]);
assert.equal(new Set(cases('guards', 3)).size, 3);
const paired = codes => new Set([...codes].flatMap(c => [c + '/zh', c + '/en']));
const positive = cases('flow', 94);
const negative = cases('negative', 3);
const recovery = third ? cases('recovery',94) : [];
const rollback = third ? cases('rollback',1) : [];
if (third) {
  assert.equal(cases('seed',35,'browserSeed').reduce((sum,row)=>sum+row.count,0),577);
  const fresh=cases('measure',47,'browserMeasure');
  assert.deepEqual(new Map(fresh.map(t=>[t.code,t.subject])),topics);
  assert.equal(new Set(fresh.flatMap(t=>t.keys)).size,423);
  for(const row of fresh)assert.deepEqual([row.before,row.draft,row.activated,row.keys.length],[0,0,9,9]);
  const [retry] = rollback;
  assert.deepEqual([retry.topic, retry.lang, retry.rollbackChecked, retry.replayChecked], ['M-ALG-001','en',true,true]);
  for (const i of pack.items) {
    assert.ok(i.localizations.zh.explanation.includes(i.difficultyRationale.replace(/[。.]$/,'')),i.key);
    assert.equal(i.aiReview.rationale,i.difficultyRationale);
  }
  const reviewModule = require('./verification-stock-review.cjs');
  const ledger = reviewModule.audit(pack.items,reviewModule.priorRows);
  assert.deepEqual(read(stock('review-ledger.json')), ledger);
  assert.deepEqual(new Set(recovery.map(r=>r.topic+'/'+r.lang)), paired(topics.keys()));
  assert.equal(ledger.filter(i=>i.round<3 && i.revision).length,74);
  assert.equal(ledger.filter(i=>i.round===3 && i.revision).length,4);
  assert.equal(ledger.filter(i=>i.method==='expression-and-answer').length,314);
  for(const lang of ['zh','en']) {
    const seen = recovery.filter(row=>row.lang===lang).flatMap(row=>row.rounds.flatMap(r=>r.keys));
    assert.equal(seen.length,423);
    assert.deepEqual(new Set(seen),new Set(ledger.map(i=>i.key)));
  }
}
assert.deepEqual(new Set(positive.map(r => r.topic + '/' + r.lang)), paired(topics.keys()));
assert.deepEqual(new Set(negative.map(r => r.subject)), new Set(topics.values()));
for (const row of [...positive, ...negative, ...recovery, ...rollback]) {
  const failedFirst = !positive.includes(row);
  const exhausted = negative.includes(row);
  const rounds = third && failedFirst ? 3 : 2;
  assert.equal(topics.get(row.topic), row.subject);
  assert.equal(row.distinct, 25+rounds*3);
  assert.equal(row.exhaustionChecked, exhausted);
  assert.equal(row.passCount, exhausted ? (third ? 0 : 1) : 2);
  assert.deepEqual(row.rounds.map(r => [r.kind,r.n]), [
    ['diagnostic',20], ['practice',5], ['verification1',3], ['verification2',3], ...(rounds===3 ? [['verification3',3]] : []),
  ]);
  const [, practice, first, second] = row.rounds;
  assert.deepEqual([practice.right, first.right, second.right], [0, failedFirst ? 2 : 3, 3]);
  assert.deepEqual([first.verdict, second.verdict], ['needs_consolidation', failedFirst ? 'needs_consolidation' : 'repaired']);
  if(rounds===3){
    const last=row.rounds[4];
    assert.equal(last.right, exhausted ? 2 : 3);
    assert.equal(last.verdict, exhausted ? 'needs_consolidation' : 'repaired');
  }
  for(const round of row.rounds.slice(2))assert.deepEqual(round.sources,['manual']);
  assert.deepEqual(row.rounds.flatMap(r=>r.keys), Array.from({length:rounds*3},(_,i)=>row.topic+'-V'+(i+1)));
}
const browser = cases('browser', 6);
assert.deepEqual(new Set(browser.map(r => r.code + '/' + r.lang)), paired(['M-FUNC-001','P-MECH-001','C-BASIC-001']));
for (const row of browser) {
  assert.equal(row.width, row.lang === 'zh' ? 1440 : 393);
  assert.equal(row.questions, 25+perTopic);
  assert.equal(row.result, 'repaired');
  assert.equal(new Set(row.verificationRounds).size, perTopic/3);
  if (third) assert.deepEqual(row.verificationKeys,Array.from({length:9},(_,i)=>row.code+'-V'+(i+1)));
  for (const checkpoint of ['review','report-1','report-2', ...(third?['report-3']:[]), ...row.verificationRounds.map(id => 'verify-' + id)]) {
    const file = path.join(dir, 'browser-' + runs.browser, [row.code,row.lang,checkpoint].join('-') + '.png');
    assert.ok(fs.statSync(file).size > 1000, file);
  }
}
console.log('PASS evidence', {items:pack.items.length,topics:topics.size,positive:positive.length,recovery:recovery.length,negative:negative.length,browser:browser.length,rollback:rollback.length});
