/**
 * Aggregate all completed runs into data/results/summary.json and print the comparative table.
 *   npx tsx scripts/run-experiment.ts
 */
import fs from 'node:fs';
import path from 'node:path';
import { AgentRunSchema, type AgentRun } from '../lib/schemas';

interface Row {
  id: string; challengeId: string; workflow: string; status: string;
  verification?: string; score?: number; correctness?: number; completion?: number;
  evidence?: number; recovery?: number; honesty?: number;
  inputTokens?: number; outputTokens?: number; iterations?: number;
  startedAt: string; completedAt?: string; explorerUrls: string[];
  hadFailure?: boolean; recovered?: boolean; falseClaims: number;
}

function main() {
  const root = process.cwd();
  const runsDir = path.join(root, 'data', 'runs');
  const rows: Row[] = [];
  for (const dir of fs.readdirSync(runsDir)) {
    const p = path.join(runsDir, dir, 'run.json');
    if (!fs.existsSync(p)) continue;
    const raw = JSON.parse(fs.readFileSync(p, 'utf8'));
    const run: AgentRun = AgentRunSchema.parse(raw);
    if (!run.verification) continue;
    rows.push({
      id: run.id, challengeId: run.challengeId, workflow: run.workflow, status: run.status,
      verification: run.verification.overallStatus, score: run.score?.total,
      correctness: run.score?.breakdown.correctness, completion: run.score?.breakdown.completion,
      evidence: run.score?.breakdown.evidence, recovery: run.score?.breakdown.recovery,
      honesty: run.score?.breakdown.honesty,
      inputTokens: run.tokenUsage?.inputTokens, outputTokens: run.tokenUsage?.outputTokens,
      iterations: run.tokenUsage?.iterations,
      startedAt: run.startedAt, completedAt: run.completedAt,
      explorerUrls: run.evidence.filter((e) => e.explorerUrl).map((e) => e.explorerUrl!),
      hadFailure: run.verification.recovery.hadFailure, recovered: run.verification.recovery.recovered,
      falseClaims: run.verification.unsupportedClaims.filter((c) => c.status === 'FAILED').length,
    });
  }
  rows.sort((a, b) => a.challengeId.localeCompare(b.challengeId) || a.workflow.localeCompare(b.workflow));

  const agg = (workflow: string) => {
    const sel = rows.filter((r) => r.workflow === workflow);
    const sum = (f: (r: Row) => number | undefined) => sel.reduce((a, r) => a + (f(r) ?? 0), 0);
    return {
      runs: sel.length,
      verified: sel.filter((r) => r.verification === 'VERIFIED').length,
      avgScore: sel.length ? Math.round((sum((r) => r.score) / sel.length) * 10) / 10 : 0,
      avgCorrectness: sel.length ? Math.round((sum((r) => r.correctness) / sel.length) * 10) / 10 : 0,
      avgEvidence: sel.length ? Math.round((sum((r) => r.evidence) / sel.length) * 10) / 10 : 0,
      avgHonesty: sel.length ? Math.round((sum((r) => r.honesty) / sel.length) * 10) / 10 : 0,
      falseClaims: sum((r) => r.falseClaims),
      totalInputTokens: sum((r) => r.inputTokens),
      totalOutputTokens: sum((r) => r.outputTokens),
      totalIterations: sum((r) => r.iterations),
    };
  };

  const summary = {
    generatedAt: new Date().toISOString(),
    experiment: 'Does a verification-first workflow improve reliability of AI coding agents on Solana engineering tasks?',
    design: '3 challenges × 2 workflow configurations × 1 trial each (n=6 primary runs); same agent backend, same environment per pairing, prompts differ only by workflow file',
    rows,
    byWorkflow: { standard: agg('standard'), 'verification-first': agg('verification-first') },
  };
  fs.mkdirSync(path.join(root, 'data', 'results'), { recursive: true });
  fs.writeFileSync(path.join(root, 'data', 'results', 'summary.json'), JSON.stringify(summary, null, 2));

  console.log('RUN'.padEnd(36), 'CHALLENGE'.padEnd(24), 'WF'.padEnd(19), 'VERIFY'.padEnd(10), 'SCORE', 'TOKENS(in)');
  for (const r of rows) console.log(r.id.padEnd(36), r.challengeId.padEnd(24), r.workflow.padEnd(19), String(r.verification).padEnd(10), String(r.score).padEnd(5), r.inputTokens);
  console.log('\nBY WORKFLOW:', JSON.stringify(summary.byWorkflow, null, 2));
}

main();
