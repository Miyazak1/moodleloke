'use strict';
const assert = require('node:assert/strict');
require('../backend/node_modules/ts-node').register({ transpileOnly: true, compilerOptions: { module: 'commonjs', moduleResolution: 'node' } });
const { AdaptiveQuestionProviderService } = require('../backend/src/csca-special-practice/adaptive-question-provider.service');
async function main() {
  const fs=require('node:fs'),vm=require('node:vm'),ts=require('../backend/node_modules/typescript');
  const source=fs.readFileSync(require.resolve('../backend/src/csca-special-practice/csca-adaptive.service.ts'),'utf8');
  const fallback=source.match(/function fallbackDifficulty\([\s\S]*?\n\}/)[0];
  const grade=vm.runInNewContext(ts.transpileModule(fallback,{compilerOptions:{target:ts.ScriptTarget.ES2021}}).outputText+';fallbackDifficulty');
  for(const [input,zh,en,vi] of [['basic','基础','Core','Cơ bản'],['medium','中等','Medium','Trung bình'],['hard','较难','Advanced','Khó hơn'],['挑战','挑战','Challenge','Thử thách']]){
    assert.equal(grade(input,'zh'),zh);assert.equal(grade(input,'en'),en);assert.equal(grade(input,'vi'),vi);
  }
  const topic = { id: 1, code: 'P-OPT-001', title: '几何光学', subject: 'physics', syllabusVersion: '2025' };
  const slot = { topicId: 1, code: topic.code, title: topic.title, module: '光学', targetDifficulty: '较难', reason: 'diagnostic_baseline' };
  let rows = ['基础', '中等', '较难'].map((designedDifficulty, i) => ({ id: i + 1, version: 1, sourceType: 'manual_supervised_pack',
    topicId: 1, questionType: 'single-choice', prompt: 'A thin lens forms an image. Select the correct result.',
    options: ['A', 'B', 'C', 'D'].map((id, i) => ({ id, text: String(i) })), correctAnswer: 'A', explanation: 'Use the lens equation.',
    designedDifficulty, empiricalDifficulty: '基础', difficultyConfidence: 0.9, syllabusVersion: '2025', topic,
    generationMetadata: {}, reviewMetadata: {} }));
  const db = { cscaQuestion: { findMany: async a => a.where.sourceType === 'ai' ? [] : rows }, cscaTopicMapping: { findMany: async () => [] },
    specialPracticeQuestion: { findMany: async () => [] }, cscaQuestionExposure: { findMany: async () => [] },
    cscaAdaptiveInventoryEvent: { createMany: async () => assert.fail('unexpected figure hold') } };
  const provider = new AdaptiveQuestionProviderService(db);
  const picked = await provider.pickQuestions(1, [slot], 1, undefined, { initialDiagnostic: true });
  assert.equal(picked[0].questionId, 3, 'A nonmath diagnostic must use the exact design-difficulty slot, not easier empirical labels.');
  assert.equal(picked[0].questionDifficulty, '较难');
  rows = rows.slice(0, 2);
  assert.equal((await provider.pickQuestions(1, [slot], 1, undefined, { initialDiagnostic: true })).length, 0, 'No wrong-grade or fallback filler.');
  assert.equal((await provider.pickQuestions(1, [slot], 1)).length, 1, 'Ordinary practice remains compatible.');
  console.log('PASS nonmath diagnostic exact design difficulty and no fallback filler; ordinary practice unchanged.');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
