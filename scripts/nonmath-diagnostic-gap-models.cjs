'use strict';
// Offline checks for six explicitly bounded editorial tasks. This is not a generator,
// a general scientific solver, a difficulty calibration or publication authorization.
const assert = require('node:assert/strict');
const number = '[+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)(?:e[+-]?\\d+)?';
function quantity(text, label) {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = text.match(new RegExp(`\\b${escaped}\\s*=\\s*(${number})(?!\\d|\\.\\d)`, 'i'));
  assert.ok(match, 'Missing bounded-model quantity ' + label);
  const value = Number(match[1]);
  assert.ok(Number.isFinite(value));
  return value;
}
function matchPair(body, expected, tolerance = 0.006) {
  const matches = body.options.filter(option => Object.entries(expected).every(([label, value]) => {
    const actual = quantity(option.text, label);
    return Math.abs(actual - value) <= Math.max(1e-8, Math.abs(value) * tolerance);
  }));
  assert.equal(matches.length, 1, 'Exactly one full option must match the derived quantities.');
  return matches[0].id;
}
function checkRevisionModel(model, body) {
  const q = label => quantity(body.prompt, label);
  if (model === 'magnetic_boundary_arc') {
    const m = q('m'), charge = q('q'), speed = q('v'), alpha = q('alpha') * Math.PI / 180, d = q('d');
    assert.ok(m > 0 && charge > 0 && speed > 0 && d > 0 && alpha > 0 && alpha < Math.PI / 2);
    assert.ok(body.prompt.includes('negative y direction towards positive x') && body.prompt.includes('positive z'));
    const radius = d / (2 * Math.sin(alpha)), B = m * speed / (charge * radius), t = 2 * alpha * radius / speed;
    // Check the selected arc against the actual Cartesian trajectory, not just a stored answer.
    const omega = charge * B / m, center = { x: -radius * Math.cos(alpha), y: -radius * Math.sin(alpha) };
    const point = time => ({ x: center.x + radius * Math.cos(alpha - omega * time), y: center.y + radius * Math.sin(alpha - omega * time) });
    assert.ok(Math.abs(point(0).x) < 1e-9 && Math.abs(point(t).x) < 1e-9);
    assert.ok(Math.abs(point(t).y + d) < 1e-9);
    for (let i = 1; i < 20; i++) assert.ok(point(t * i / 20).x > 0);
    return { kind: 'bounded_editorial_recomputation', answer: matchPair(body, { B, t }), result: { radius, B, t }, model };
  }
  if (model === 'induction_reversal_charge_heat') {
    const N = q('N'), area = q('A'), resistance = q('R'), dt = q('dt');
    assert.ok(N > 0 && area > 0 && resistance > 0 && dt > 0);
    assert.ok(/linearly/.test(body.prompt) && /Ignore self-inductance/.test(body.prompt));
    const emf = N * area * Math.abs(q('B2') - q('B1')) / dt, current = emf / resistance;
    const Q = current * dt, H = current ** 2 * resistance * dt;
    return { kind: 'bounded_editorial_recomputation', answer: matchPair(body, { Q, H }), result: { emf, current, Q, H }, model };
  }
  if (model === 'single_lens_inverse') {
    const M1 = q('M1'), M2 = q('M2'), du = q('du'), a = M1 / (1 + M1), b = M2 / (1 + M2);
    assert.ok(M1 > M2 && M2 > 0 && du > 0);
    const u1 = b * du / (a - b), f = a * u1, v1 = M1 * u1, u2 = u1 + du, v2 = M2 * u2;
    assert.ok(u1 > f && u2 > f && v1 > 0 && v2 > 0);
    assert.ok(Math.abs(1 / u1 + 1 / v1 - 1 / f) < 1e-9);
    assert.ok(Math.abs(1 / u2 + 1 / v2 - 1 / f) < 1e-9);
    return { kind: 'bounded_editorial_recomputation', answer: matchPair(body, { f, v1 }), result: { u1, v1, u2, v2, f }, model };
  }
  if (model === 'hydrogen_transition_comparison') {
    const K = q('K'), states = Array.from(body.prompt.matchAll(/\bn\s*=\s*(\d+)/g), m => Number(m[1]));
    assert.equal(states.length, 4);
    const gap = (high, low) => { assert.ok(high > low && low > 0); return K * (1 / low ** 2 - 1 / high ** 2); };
    const energy = gap(states[0], states[1]), referenceEnergy = gap(states[2], states[3]);
    assert.ok(K > 0);
    const comparison = energy > referenceEnergy ? 'shorter' : energy < referenceEnergy ? 'longer' : 'same';
    const matches = body.options.filter(o => Math.abs(Number(o.text.match(new RegExp(`^(${number})`))?.[1]) - energy) < 0.01 && o.text.endsWith(comparison));
    assert.equal(matches.length, 1);
    return { kind: 'bounded_editorial_recomputation', answer: matches[0].id, result: { energy, referenceEnergy, comparison }, model };
  }
  if (model === 'activity_then_remaining_fraction') {
    const initial = q('A0'), later = q('A1'), t1 = q('t1'), t2 = q('t2');
    assert.ok(initial > later && later > 0 && t1 > 0 && t2 >= 0);
    const halfLife = t1 / Math.log2(initial / later), remaining = 2 ** (-(t1 + t2) / halfLife);
    const matches = body.options.filter(o => { const [n, d] = o.text.split('/').map(Number); return Number.isFinite(n / d) && Math.abs(n / d - remaining) < 1e-9; });
    assert.equal(matches.length, 1);
    return { kind: 'bounded_editorial_recomputation', answer: matches[0].id, result: { halfLife, remaining }, model };
  }
  if (model === 'gas_amount_withdrawal') {
    const R = q('R'), n1 = q('P1') * q('V1') / (R * q('T1')), n2 = n1 - q('dn');
    assert.ok(R > 0 && n1 > 0 && n2 > 0 && q('P2') > 0 && q('T2') > 0);
    const volume = n2 * R * q('T2') / q('P2');
    const matches = body.options.filter(o => Math.abs(Number.parseFloat(o.text) - volume) < 0.005);
    assert.equal(matches.length, 1);
    return { kind: 'bounded_editorial_recomputation', answer: matches[0].id, result: { n1, n2, volume }, model };
  }
  // These tasks are content-bound qualitative technical conclusions, not automated
  // semantic solvers. The caller validates the complete draft hash before using them.
  const qualitative = {
    optical_experiment_claims: { answer: 'A', claims: { I: true, II: true, III: true, IV: false } },
    volumetric_procedure: { answer: 'A', reason: 'Only A preserves aliquot amount, final volume, calibration temperature and mixing.' },
    ammonia_preparation_collection: { answer: 'C', reason: 'CaO compatibility and an explicitly inverted dry jar; no water collection or acid dryer.' },
    chloralkali_process: { answer: 'A', reason: 'Anode chlorine, cathode hydrogen and caustic product with stream separation.' },
    classification_sequence: { answer: 'D', reason: 'Homogeneous mixture, physical state changes and an ionic compound.' }
  };
  assert.ok(qualitative[model], 'Unknown editorial verification model');
  return { kind: 'content_bound_qualitative_technical_review', ...qualitative[model], model,
    limitations: ['No independent human approval, automatic semantic verification or calibrated difficulty is claimed.'] };
}
module.exports = { quantity, checkRevisionModel };
