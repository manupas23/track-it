'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { addKinematics } = require('../kinematics.js');

function near(actual, expected) {
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) < 1e-9,
    `expected ${expected}, got ${actual}`);
}

function quadratic(times) {
  const rows = times.map(t => ({ t, x: 2*t*t + 3*t + 5, y: -3*t*t + 4*t + 6 }));
  return addKinematics(rows);
}

function checkQuadratic(times) {
  for (const row of quadratic(times).slice(1, -1)) {
    const vx = 4*row.t + 3, vy = -6*row.t + 4;
    near(row.vx, vx);
    near(row.vy, vy);
    near(row.v, Math.hypot(vx, vy));
    near(row.ax, 4);
    near(row.ay, -6);
    near(row.a, Math.hypot(4, -6));
  }
}

test('quadratic motion with a larger following gap', () => checkQuadratic([0, 1, 3]));
test('quadratic motion with a larger preceding gap', () => checkQuadratic([0, 2, 3]));
test('quadratic motion with equal spacing', () => checkQuadratic([-1, 0, 1, 2]));
test('quadratic motion over multiple fractional irregular intervals', () => {
  checkQuadratic([-0.5, 0, 0.1, 0.7, 1.2]);
});
test('constant velocity with irregular gaps', () => {
  const rows = [-1, -0.3, 1.3, 3.5].map(t => ({ t, x: 2*t + 5, y: -4*t + 1 }));
  for (const row of addKinematics(rows).slice(1, -1)) {
    near(row.vx, 2);
    near(row.vy, -4);
    near(row.v, Math.hypot(2, -4));
    near(row.ax, 0);
    near(row.ay, 0);
    near(row.a, 0);
  }
});
test('endpoints and tracks with fewer than three samples have no derivatives', () => {
  for (const times of [[], [0], [0, 1], [0, 1, 3]]) {
    const rows = quadratic(times);
    assert.equal(rows.length, times.length);
    for (const row of rows.filter((_, i) => i === 0 || i === rows.length - 1)) {
      for (const key of ['vx', 'vy', 'v', 'ax', 'ay', 'a']) {
        assert.ok(Number.isNaN(row[key]), `${key} should be NaN`);
      }
    }
  }
});
