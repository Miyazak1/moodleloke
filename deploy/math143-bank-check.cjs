'use strict';
// Pipe to node in the candidate runtime. No web bootstrap, generation or writes.
const assert = require('node:assert/strict');
const { PrismaClient } = require('/app/backend/node_modules/@prisma/client');
const code = '/app/backend/dist/backend/src/';
const { VerifiedMath143Adapter } = require(code + 'question-engine-plugin/verified-math143.adapter');
const { AdaptiveQuestionProviderService } = require(code + 'csca-special-practice/adaptive-question-provider.service');
const { buildMathInitialDiagnosticPlan, diagnosticDifficultyBand } = require(code + 'csca-special-practice/math-initial-diagnostic.policy');
const db = new PrismaClient();
const env = process.env;
const mode = process.argv[2];

async function inspect() {
  assert(['topics','stock'].includes(mode));
  const url = new URL(env.DATABASE_URL);
  const expected = process.argv[3] === '--local-rehearsal' ? 'moodlelike_math143_diagnostic_acceptance' : 'moodlelike';
  assert(url.hostname === 'db' && url.pathname === '/' + expected);
  assert.equal(env.QUESTION_ENGINE_PLUGIN_ID,'verified-math-1.43');
  assert.equal(env.QUESTION_ENGINE_PLUGIN_ENABLED,'true');
  assert.equal(env.MOODLELIKE_MATH_ENGINE_ENABLED,'true');
  assert.equal(env.MATH143_REALTIME_ENABLED,'false');
  assert.equal(env.MATH143_PREBUILD_ENABLED,'false');
  assert.equal(env.MATH143_INVENTORY_BATCHES,'20');
  assert.equal(env.MATH143_DIAGNOSTIC_SETS,'10');
  assert.notEqual(env.PRACTICE_DAILY_LIMIT_ENABLED,'true');
  const catalog = new VerifiedMath143Adapter().catalog().cells;
  assert.equal(catalog.length,36);
  const topics = await db.$transaction(async tx => {
    await tx.$executeRawUnsafe('SET TRANSACTION READ ONLY');
    const [row] = await tx.$queryRawUnsafe('SELECT current_database() AS db');
    assert.equal(row.db,expected);
    return tx.cscaExamTopic.findMany({where:{subject:'math',status:'published'}});
  });
  const plan = buildMathInitialDiagnosticPlan(topics,catalog,20);
  const byCode = new Map(plan.plannedTopics.map(t=>[t.code,t]));
  assert.equal(byCode.size,12);
  if (mode === 'topics') return console.log('TOPICS_OK 12 topics, 36 cells, 20 diagnostic slots');
  const provider = new AdaptiveQuestionProviderService(db);
  const seen = new Set();
  let practice = 0, diagnostic = 0;
  const shortages = [];
  for (const [name,topic] of byCode) {
    const count = await db.cscaQuestion.count({where:{topicId:topic.topicId,status:'approved',sourceType:'verified_math_engine'}});
    for (const band of ['basic','medium','hard']) {
      const slots = plan.plannedTopics.filter(t=>t.code===name && diagnosticDifficultyBand(t.targetDifficulty)===band);
      for (const purpose of ['practice','diagnostic']) {
        const diag = purpose === 'diagnostic';
        const min = diag ? slots.length * 10 : 100;
        if (!min) continue;
        const rows = count ? await db.$transaction(async tx => {
          await tx.$executeRawUnsafe('SET TRANSACTION READ ONLY');
          return provider.pickQuestions(null,diag ? Array(count).fill(slots[0]) : [topic],count,band,
            {initialMathDiagnostic:diag,inventory:purpose},tx);
        },{timeout:90000}) : [];
        if (rows.length < min) shortages.push({name,band,purpose,min,available:rows.length});
        for (const row of rows) {
          assert(!seen.has(row.questionId),'Repeated stock ID');
          seen.add(row.questionId);
        }
        if (diag) diagnostic += rows.length;
        else practice += rows.length;
      }
    }
  }
  console.log(JSON.stringify({practice,diagnostic,shortages}));
  assert.equal(shortages.length,0,'INCOMPLETE_BANK');
  console.log('STOCK_OK');
}
inspect().catch(e=>{ console.error(e.code || e.name,'Bank check failed'); process.exitCode=1; })
  .finally(()=>db.$disconnect());
