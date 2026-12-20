'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { fork } = require('node:child_process');
const manifest = require('./integration.json');
const { runtimeDirectory, verifyArchive, verifyRuntime, verifyRuntimeAsync } = require('./install.cjs');

function status() {
  verifyArchive();
  const installed = fs.existsSync(runtimeDirectory);
  const verification = installed ? verifyRuntime() : null;
  return description(installed, verification);
}
function description(installed, verification) {
  return {
    schemaVersion: manifest.schemaVersion, applicationVersion: manifest.applicationVersion,
    archiveSha256: manifest.archiveSha256, installed, verification,
    cellCount: manifest.cells, scopeCount: manifest.scopes,
    boundary: 'verified_generation_requires_host_publication', providerCalls: 0, costUsd: 0,
    studentPublicationAllowed: false
  };
}

async function workerCatalog() {
  verifyArchive();
  return remember(readCatalog(description(true, await verifyRuntimeAsync())));
}
function readCatalog(verified = status()) {
  if (!verified.installed) throw Error('verified_math_runtime_not_installed');
  const { catalog: cells } = require(path.join(runtimeDirectory, 'src', 'lab-catalog-v2.cjs'));
  const stock = require(path.join(runtimeDirectory, 'src', 'capacity-v9.cjs'));
  return { ...verified, cells: cells.map(({ id, topicCode, title, difficulty, scopes }) => ({ id, topicCode, title, difficulty,
    scopes: scopes.map(scope => {
      const row = stock.row(id, scope.id);
      return { ...scope, capacity: row?.entries.length ?? 0, samplingMode: row ? 'finite-stock-index' : 'parameter-seed' };
    }) })) };
}

function validateInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)
    || Object.keys(input).some(key => !['cellId', 'scopeId', 'seed'].includes(key))
    || typeof input.cellId !== 'string' || input.cellId.length > 80
    || typeof input.scopeId !== 'string' || input.scopeId.length > 240
    || !Number.isSafeInteger(input.seed) || input.seed < 0 || input.seed > 2147483646) {
    throw Error('math_lab_preview_input_invalid');
  }
  const cell = catalog().cells.find(item => item.id === input.cellId);
  if (!cell || !cell.scopes.some(scope => scope.id === input.scopeId)) throw Error('math_lab_scope_invalid');
  return { cellId: input.cellId, scopeId: input.scopeId, seed: input.seed };
}

// A worker owns a single verified frozen installation. Cache metadata only.
// The CLI can still request a fresh on-disk check via status().
let snapshot, blocked = false;
let checkedAt = 0;
const MAX_AGE = 15 * 60 * 1000;
function remember(value) {
  if (!value.installed || value.applicationVersion !== manifest.applicationVersion ||
      value.archiveSha256 !== manifest.archiveSha256 || value.cells.length !== manifest.cells ||
      value.cells.reduce((n, c) => n + c.scopes.length, 0) !== manifest.scopes) {
    throw Error('math_lab_runtime_integrity_failed');
  }
  const freeze = obj => {
    if (!obj || typeof obj !== 'object' || Object.isFrozen(obj)) return;
    Object.values(obj).forEach(freeze);
    Object.freeze(obj);
  };
  freeze(value);
  blocked = false;
  checkedAt = Date.now();
  snapshot = value;
  return value;
}
function catalog() {
  if (blocked) throw Error('math_lab_runtime_integrity_failed');
  return snapshot ?? remember(readCatalog());
}
function cachedStatus() {
  return blocked ? { installed: false } : catalog();
}
function needsCheck() {
  return Date.now() - checkedAt >= (blocked ? 30000 : MAX_AGE);
}

let worker, idle, pending = 0;
const workerUsage = { cpuUs:0, peakRss:0, starts:0, initMs:0, maxInitMs:0 };
function usage() { return { ...workerUsage, pending }; }
let queue = Promise.resolve();
function retire(slot) {
  if (!slot || worker !== slot) return;
  clearTimeout(idle);
  worker = undefined;
  slot.child.kill();
}
function exchange(slot, message, timeoutMs) {
  return new Promise((resolve, reject) => {
    const { child } = slot;
    child.ref();
    child.channel?.ref();
    const finish = (error, value) => {
      if (slot.finish !== finish) return;
      slot.finish = null;
      clearTimeout(timer);
      if (error) {
        retire(slot);
        reject(error);
      } else resolve(value);
    };
    slot.finish = finish;
    const timer = setTimeout(() => finish(Error('math_lab_preview_timeout')), timeoutMs);
    try { child.send(message, error => { if (error) finish(error); }); }
    catch (error) { finish(error); }
  });
}
async function ensureWorker(force) {
  clearTimeout(idle);
  if (worker && (force || worker.count >= 128 || needsCheck())) retire(worker);
  if (worker) return worker;
  // Do not inherit Provider keys, DATABASE_URL, NODE_OPTIONS, preload hooks or NODE_PATH.
  const env = Object.fromEntries(['PATH', 'Path', 'SystemRoot', 'SYSTEMROOT', 'WINDIR', 'TEMP', 'TMP', 'HOME', 'USERPROFILE']
    .filter(key => process.env[key]).map(key => [key, process.env[key]]));
  env.NODE_ENV = 'test';
  const child = fork(path.join(__dirname, 'worker.cjs'), [], {
    cwd: runtimeDirectory, env, execArgv: ['--max-old-space-size=512'],
    windowsHide: true, stdio: ['ignore', 'ignore', 'ignore', 'ipc']
  });
  const slot = worker = { child, count: 0, finish: null };
  const failed = () => {
    slot.finish?.(Error('math_lab_preview_worker_failed'));
    retire(slot);
  };
  child.on('error', failed);
  child.once('exit', failed);
  child.once('disconnect', failed);
  child.on('message', msg => {
    if (msg.usage) {
      workerUsage.cpuUs += Math.max(0, msg.usage.cpuUs - (slot.lastCpuUs || 0));
      slot.lastCpuUs = msg.usage.cpuUs;
      workerUsage.peakRss = Math.max(workerUsage.peakRss, msg.usage.rss);
    }
    slot.finish?.(msg.ok ? null : Error(msg.error), msg.value);
  });
  try {
    const start = Date.now();
    remember(await exchange(slot, { init: true }, 120000));
    workerUsage.starts++;
    workerUsage.initMs += Date.now() - start;
    workerUsage.maxInitMs = Math.max(workerUsage.maxInitMs, Date.now() - start);
    return slot;
  } catch (error) {
    snapshot = undefined;
    checkedAt = Date.now();
    blocked = true;
    retire(slot);
    throw error;
  }
}
function enqueue(work) {
  if (pending >= 16) return Promise.reject(Error('math_lab_preview_busy'));
  pending++;
  const result = queue.then(work).finally(() => {
    pending--;
    if (worker && !pending) {
      const slot = worker;
      slot.child.channel?.unref();
      slot.child.unref();
      idle = setTimeout(() => retire(slot), 120000);
      idle.unref();
    }
  });
  queue = result.catch(() => undefined);
  return result;
}
let preparing;
let presentationReady = false;
function preparePresentation() {
  if (presentationReady || !snapshot || blocked) return;
  // These are read-only admission tables used when displaying stored figures.
  // Pay their synchronous load cost once before accepting the first request.
  for (const file of ['capacity-v9.cjs', 'admission-boundary.cjs']) {
    require(path.join(runtimeDirectory, 'src', file));
  }
  require('../diagrams/index.cjs');
  presentationReady = true;
}
function prepare(force = false, catalogOnly = false) {
  if (preparing) return preparing;
  preparing = enqueue(async () => {
    const slot = await ensureWorker(force);
    // The integrity-checked catalog is already frozen in the parent. Bank-only
    // readers do not need the idle generator. A later refill starts its own.
    if (catalogOnly) {
      if (!slot.count && pending === 1) retire(slot);
      preparePresentation();
    }
  })
    .finally(() => { preparing = undefined; });
  return preparing;
}
function generatePreview(input, { timeoutMs = 120000 } = {}) {
  return enqueue(async () => {
    const slot = await ensureWorker(false);
    const validated = validateInput(input);
    slot.count++;
    return exchange(slot, validated, timeoutMs);
  });
}
async function shutdown() {
  await queue;
  retire(worker);
}
module.exports = { status, usage, workerCatalog, cachedStatus, needsCheck, catalog, prepare, shutdown, validateInput, generateVerifiedQuestion: generatePreview, generatePreview };
