const assert = require('node:assert/strict');
require('../backend/node_modules/ts-node').register({ transpileOnly: true, compilerOptions: { module: 'commonjs', moduleResolution: 'node' } });
const { practiceDay, practiceQuotaPolicy } = require('../backend/src/csca-special-practice/practice-quota.service');
const keys = ['PRACTICE_DAILY_LIMIT_ENABLED', 'PRACTICE_DAILY_LIMIT', 'PRACTICE_DAILY_LIMIT_EFFECTIVE_AT'];
const previous = Object.fromEntries(keys.map(k => [k, process.env[k]]));
try {
  keys.forEach(k => delete process.env[k]);
  assert.equal(practiceQuotaPolicy().enabled, false); assert.equal(practiceQuotaPolicy().limit, 200);
  const before = practiceDay(new Date('2026-12-11T15:59:59.999Z'));
  const after = practiceDay(new Date('2026-12-11T16:00:00Z'));
  assert.equal(before.key, '2026-12-11'); assert.equal(after.key, '2026-12-12'); assert.equal(before.end.toISOString(), after.start.toISOString());
  process.env.PRACTICE_DAILY_LIMIT_ENABLED = 'true';
  const invalid = error => error.getStatus() === 503 && error.getResponse().code === 'PRACTICE_QUOTA_CONFIGURATION_INVALID';
  assert.throws(() => practiceQuotaPolicy(), invalid);
  process.env.PRACTICE_DAILY_LIMIT_EFFECTIVE_AT = '2026-12-12T00:00:00+08:00';
  assert.equal(practiceQuotaPolicy(new Date('2026-12-11T15:59:59Z')).enabled, false);
  assert.equal(practiceQuotaPolicy(new Date('2026-12-11T16:00:00Z')).enabled, true);
  process.env.PRACTICE_DAILY_LIMIT = 'NaN'; assert.throws(() => practiceQuotaPolicy(), invalid);
  process.env.PRACTICE_DAILY_LIMIT_ENABLED = 'false'; assert.equal(practiceQuotaPolicy().enabled, false);
  console.log('PASS default-off, explicit activation, invalid enabled configuration and Beijing midnight.');
} finally { for (const key of keys) if (previous[key] === undefined) delete process.env[key]; else process.env[key] = previous[key]; }
