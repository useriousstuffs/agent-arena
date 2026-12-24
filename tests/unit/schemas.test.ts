import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  AgentRunSchema,
  ChallengeDefinitionSchema,
  ExecutionEventSchema,
  VerificationReportSchema,
  WorkflowSchema,
} from '../../lib/schemas';

const ROOT = process.cwd();

test('all challenge definitions validate against the schema', () => {
  const dir = path.join(ROOT, 'challenges');
  const names = fs.readdirSync(dir).filter((n) => fs.existsSync(path.join(dir, n, 'challenge.json')));
  assert.ok(names.length >= 3, 'expected at least 3 challenges');
  for (const name of names) {
    const raw = JSON.parse(fs.readFileSync(path.join(dir, name, 'challenge.json'), 'utf8'));
    const parsed = ChallengeDefinitionSchema.parse(raw);
    assert.ok(parsed.requirements.length > 0);
    assert.ok(parsed.acceptanceCriteria.length > 0);
  }
});

test('workflow enum accepts only the two configurations', () => {
  assert.equal(WorkflowSchema.parse('standard'), 'standard');
  assert.equal(WorkflowSchema.parse('verification-first'), 'verification-first');
  assert.throws(() => WorkflowSchema.parse('freeform'));
});

test('a minimal AgentRun passes and defaults are applied', () => {
  const run = AgentRunSchema.parse({
    id: 'r1', challengeId: 'sol-transfer-v1', workflow: 'standard',
    agentTool: 'test', executionMode: 'automated', status: 'PENDING',
    startedAt: new Date().toISOString(),
  });
  assert.deepEqual(run.limitations, []);
  assert.deepEqual(run.evidence, []);
});

test('all recorded run.json files parse against AgentRunSchema', () => {
  const dir = path.join(ROOT, 'data', 'runs');
  const runDirs = fs.readdirSync(dir).filter((n) => fs.existsSync(path.join(dir, n, 'run.json')));
  assert.ok(runDirs.length >= 6, 'expected at least 6 recorded runs');
  for (const d of runDirs) {
    const raw = JSON.parse(fs.readFileSync(path.join(dir, d, 'run.json'), 'utf8'));
    assert.doesNotThrow(() => AgentRunSchema.parse(raw));
  }
});

test('all recorded verification reports parse and every real run passed its checks', () => {
  const dir = path.join(ROOT, 'data', 'runs');
  for (const d of fs.readdirSync(dir)) {
    const p = path.join(dir, d, 'verification.json');
    if (!fs.existsSync(p)) continue;
    const report = VerificationReportSchema.parse(JSON.parse(fs.readFileSync(p, 'utf8')));
    assert.ok(report.checks.length >= 8, `run ${d} has too few checks`);
    assert.equal(report.overallStatus, 'VERIFIED');
    assert.equal(report.unsupportedClaims.some((c) => c.status === 'FAILED'), false, `run ${d} has a false claim`);
  }
});

test('execution events parse and use only known event types', () => {
  const dir = path.join(ROOT, 'data', 'runs', 'sol-transfer-standard-01');
  const events = JSON.parse(fs.readFileSync(path.join(dir, 'events.json'), 'utf8'));
  assert.ok(events.length >= 5);
  for (const e of events) assert.doesNotThrow(() => ExecutionEventSchema.parse(e));
});
