'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { runtimeDirectory, verifyArchive, verifyRuntime } = require('./install.cjs');
const runtime = require('./runtime.cjs');
const cone = require('./examples/cone.json');
const load = file => require(path.join(runtimeDirectory, 'src', file));

test('frozen archive, installed files and both upstream bundle gates agree', () => {
  verifyArchive(); assert.equal(verifyRuntime().version, '1.43.0');
  for (const script of ['verify-bundle.cjs', 'verify-capacity-bundle.cjs']) {
    const result = spawnSync(process.execPath, [path.join(runtimeDirectory, 'scripts', script)], { cwd: runtimeDirectory, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr); process.stdout.write(result.stdout);
  }
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'moodlelike-math-lab-manifest-'));
  try {
    fs.writeFileSync(path.join(directory, 'RELEASE-FILES.sha256'), '0'.repeat(64) + ' src/meaning/solid.cjs\n');
    assert.throws(() => verifyRuntime(directory), /release_manifest_digest_mismatch/);
  } finally { fs.unlinkSync(path.join(directory, 'RELEASE-FILES.sha256')); fs.rmdirSync(directory); }
});

test('catalog binds all 36 cells and 141 exact scopes; API rejects arbitrary task overrides', () => {
  const { cells } = runtime.catalog();
  assert.equal(cells.length, 36); assert.equal(cells.reduce((sum, cell) => sum + cell.scopes.length, 0), 141);
  assert.equal(new Set(cells.map(cell => cell.topicCode)).size, 12);
  const scopes = cells.flatMap(cell => cell.scopes);
  assert.equal(scopes.filter(scope => scope.samplingMode === 'finite-stock-index').length, 60);
  assert.equal(scopes.filter(scope => scope.samplingMode === 'parameter-seed').length, 81);
  assert.ok(scopes.filter(scope => scope.samplingMode === 'parameter-seed').every(scope => scope.capacity === 0));
  assert.deepEqual(runtime.validateInput(cone), cone);
  for (const input of [{ ...cone, seed: -1 }, { ...cone, seed: 1.5 }, { ...cone, cellId: 'M-SET-001:basic' }, { ...cone, admissionVersion: null }, { ...cone, samplingVersion: 'legacy' }, { ...cone, seed: '1911' }]) {
    assert.throws(() => runtime.validateInput(input), /invalid/);
  }
});

test('real cone: exact answer, independent Oracle, typed facts, beforeStore and zero Provider', async () => {
  const preview = await runtime.generatePreview(cone);
  const r = preview.result;
  assert.equal(r.passed, true, r.reason); assert.equal(r.admission.status, 'eligible_before_history');
  assert.equal(r.admission.studentCalibrated, false); assert.equal(r.gate.productionReleaseEligible, false);
  assert.equal(r.gate.checks.solver, true); assert.equal(r.gate.checks.oracle, true);
  assert.equal(r.candidate.options.find(option => option.id === r.candidate.correctAnswer).text, '1527/200π cm^2');
  assert.equal(r.questionArtifact.nativeTypedGeneration, true);
  assert.equal(r.questionArtifact.scopeId, cone.scopeId);
  assert.deepEqual([preview.providerCalls, preview.costUsd, preview.databaseReads, preview.databaseWrites], [0, 0, 0, 0]);
  assert.equal(preview.studentPublicationAllowed, false);
  assert.deepEqual(Object.keys(preview.presentation).sort(), ['localizations', 'options', 'prompt']);
  assert.deepEqual(Object.keys(preview.presentation.localizations.zh).sort(), ['options', 'prompt']);
  for (const forbidden of ['correctAnswer', 'explanation', 'originalPrompts', 'generationSource', 'answerBinding', 'facts']) {
    assert.equal(JSON.stringify(preview.presentation).includes('"' + forbidden + '"'), false);
  }
  assert.equal(preview.presentation.prompt, r.candidate.prompt);
  const config = load('config.cjs').batchConfig({ cells: [cone.cellId], scopes: { [cone.cellId]: [cone.scopeId] }, count: 1, seed: cone.seed }, 1);
  const claim = { cell_id: cone.cellId, scope_id: cone.scopeId, seed: cone.seed, config };
  const tampered = structuredClone(r); tampered.questionArtifact.facts[0].predicate += '_tampered';
  assert.throws(() => load('admission-boundary.cjs').beforeStore(claim, tampered), /question_artifact_mismatch/);
  const badOracle = structuredClone(r); badOracle.gate.checks.oracle = false;
  const rejected = load('admission-boundary.cjs').beforeStore(claim, badOracle);
  assert.equal(rejected.passed, false); assert.equal(rejected.admission.status, 'rejected');
  const badHint = structuredClone(r); badHint.questionArtifact.hintHash = '0'.repeat(64);
  assert.throws(() => load('admission-boundary.cjs').beforeStore(claim, badHint), /question_artifact_mismatch/);
});

test('basic and medium previews use the same frozen admission path', async () => {
  const cells = runtime.catalog().cells;
  for (const id of ['M-SET-001:basic', 'M-GEO-002:medium']) {
    const cell = cells.find(item => item.id === id);
    const preview = await runtime.generatePreview({ cellId: id, scopeId: cell.scopes[0].id, seed: 0 });
    assert.equal(preview.result.passed, true, preview.result.reason);
    assert.equal(preview.result.admission.status, 'eligible_before_history');
  }
});

test('one warm isolated worker serves concurrent requests without sharing evidence', async () => {
  await runtime.prepare(true);
  const snapshot = runtime.catalog();
  assert.ok(Object.isFrozen(snapshot.cells[0].scopes[0]));
  const read = fs.readFileSync;
  try {
    fs.readFileSync = () => { throw Error('unexpected host file read'); };
    for (let i = 0; i < 10; i++) assert.equal(runtime.cachedStatus().installed, true);
    const input = { cellId: snapshot.cells[0].id, scopeId: snapshot.cells[0].scopes[0].id };
    const hashes = [
      'cd27d16e7a88dfa0d99329d73045f1f24c946e6d8b71b7bc639aec278b8d35ee',
      '8957cbf678318273527c4efb8c8947a0e938f0a689864a9bb2da8830ea66ba6d',
      'f5b5019948d7b77f7e0a86ef2c40dda44bab1e4ef8f1072b195ea41a90162f26'
    ];
    const jobs = Array.from({ length: 16 }, (_, i) => runtime.generatePreview({ ...input, seed: i % 3 }));
    await assert.rejects(runtime.generatePreview(cone), /preview_busy/);
    const outputs = await Promise.all(jobs);
    for (const [i, output] of outputs.entries()) {
      assert.equal(output.result.contentHash, hashes[i % 3]);
      assert.equal(output.task.seed, i % 3);
      assert.equal(output.result.passed, true);
      assert.equal(output.providerCalls, 0);
      assert.equal(output.studentPublicationAllowed, false);
    }
    assert.notEqual(outputs[0].result.candidate, outputs[3].result.candidate);
  } finally { fs.readFileSync = read; }
});

test('a timed-out job retires the worker without poisoning the queue', async () => {
  const timeout = runtime.generatePreview(cone, { timeoutMs: 1 });
  const next = runtime.generatePreview(cone);
  await assert.rejects(timeout, /preview_timeout/);
  const result = await next;
  assert.equal(result.result.passed, true);
  assert.equal(result.task.scopeId, cone.scopeId);
  await runtime.shutdown();
});

test('expired metadata forces one refresh and async verification checks every byte', async () => {
  const { verifyRuntimeAsync } = require('./install.cjs');
  const realRead = fs.promises.readFile;
  const now = Date.now;
  try {
    fs.promises.readFile = async (...args) => {
      const bytes = await realRead(...args);
      if (path.basename(args[0]) === 'config.cjs') return Buffer.concat([bytes, Buffer.from('!')]);
      return bytes;
    };
    await assert.rejects(verifyRuntimeAsync(), /runtime_digest_mismatch/);
  } finally { fs.promises.readFile = realRead; }
  try {
    Date.now = () => now() + 16 * 60 * 1000;
    assert.equal(runtime.needsCheck(), true);
    const work = runtime.prepare(true);
    assert.equal(work, runtime.prepare(true));
    await work;
    assert.equal(runtime.needsCheck(), false);
    assert.equal(runtime.cachedStatus().verification.verifiedFiles, 1152);
  } finally { Date.now = now; await runtime.shutdown(); }
});
