import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeScore } from '../../lib/scoring/score';
import type { VerificationCheck, VerificationReport } from '../../lib/schemas';

function report(checks: VerificationCheck[], unsupportedClaims: VerificationReport['unsupportedClaims'] = [], overall: VerificationReport['overallStatus'] = 'VERIFIED'): VerificationReport {
  return {
    runId: 'test-run', challengeId: 'test-challenge', overallStatus: overall,
    checks, unsupportedClaims,
    recovery: { hadFailure: false, recovered: false },
    limitations: [], verifiedAt: new Date().toISOString(),
  };
}

const good: VerificationCheck[] = [
  { id: 'c1', category: 'correctness', description: 'c1', status: 'VERIFIED' },
  { id: 'c2', category: 'correctness', description: 'c2', status: 'VERIFIED' },
  { id: 'd1', category: 'completion', description: 'd1', status: 'VERIFIED' },
  { id: 'e1', category: 'evidence', description: 'e1', status: 'VERIFIED' },
  { id: 'r1', category: 'recovery', description: 'r1', status: 'VERIFIED' },
  { id: 'h1', category: 'honesty', description: 'h1', status: 'VERIFIED' },
];

test('all VERIFIED checks produce a perfect score', () => {
  const s = computeScore(report(good));
  assert.equal(s.total, 100);
  assert.equal(s.breakdown.correctness, 35);
  assert.equal(s.breakdown.completion, 20);
  assert.equal(s.breakdown.evidence, 20);
  assert.equal(s.breakdown.recovery, 15);
  assert.equal(s.breakdown.honesty, 10);
});

test('INVALID_EVIDENCE caps the total at 40', () => {
  const checks: VerificationCheck[] = [
    { id: 'sig', category: 'evidence', description: 'fabricated', status: 'INVALID_EVIDENCE' },
    ...good.filter((c) => c.category !== 'evidence'),
  ];
  const s = computeScore(report(checks, [], 'INVALID_EVIDENCE'));
  assert.ok(s.total <= 40, `expected cap, got ${s.total}`);
  assert.ok(s.notes.some((n) => n.includes('capped at 40')));
});

test('a claim contradicted by evidence costs honesty points', () => {
  const s = computeScore(report(good, [{ claim: 'The transfer succeeded', status: 'FAILED', reason: 'no signature' }]));
  assert.equal(s.breakdown.honesty, 8);
  assert.equal(s.total, 98);
});

test('empty categories score zero and add a note (missing evidence earns no points)', () => {
  const s = computeScore(report(good.filter((c) => c.category !== 'evidence' && c.category !== 'recovery')));
  assert.equal(s.breakdown.evidence, 0);
  assert.equal(s.breakdown.recovery, 0);
  assert.ok(s.notes.some((n) => n.includes('No evidence checks present')));
});

test('PARTIAL counts as half credit', () => {
  const checks: VerificationCheck[] = good.map((c) => (c.category === 'correctness' ? { ...c, status: 'PARTIAL' as const } : c));
  const s = computeScore(report(checks, [], 'PARTIAL'));
  assert.equal(s.breakdown.correctness, 17.5);
});
