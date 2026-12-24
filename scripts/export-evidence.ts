/**
 * Export a sanitized evidence bundle to submission/evidence/.
 *   npx tsx scripts/export-evidence.ts
 * Copies run records (no secrets — workspaces/wallet.json is never read), verification reports,
 * scores and test summaries; writes evidence-index.json.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const runsDir = path.join(root, 'data', 'runs');
const outDir = path.join(root, 'submission', 'evidence');

interface IndexRow {
  runId: string; challengeId: string; workflow: string; verification?: string; score?: number;
  txSignatures: string[]; explorerUrls: string[]; files: string[];
}

function copyFileSafe(src: string, dest: string) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function main() {
  const rows: IndexRow[] = [];
  for (const name of fs.readdirSync(runsDir)) {
    const dir = path.join(runsDir, name);
    const runPath = path.join(dir, 'run.json');
    if (!fs.existsSync(runPath)) continue;
    const run = JSON.parse(fs.readFileSync(runPath, 'utf8'));
    const files: string[] = [];
    for (const f of ['run.json', 'verification.json', 'score.json', 'events.json', 'agent-report.md', 'result.snapshot.json', 'intervention.json']) {
      const src = path.join(dir, f);
      if (fs.existsSync(src)) {
        const dest = path.join(outDir, 'runs', name, f.replace('.snapshot', ''));
        copyFileSafe(src, dest);
        files.push(path.relative(root, dest).replaceAll('\\', '/'));
      }
    }
    // Sanity: never export anything that looks like a wallet secret array of 64 ints.
    const runText = fs.readFileSync(runPath, 'utf8');
    const suspicious = /\[\s*\d{1,3}(\s*,\s*\d{1,3}){63}\s*\]/.test(runText);
    if (suspicious) throw new Error(`possible secret bytes in ${runPath} — aborting export`);

    const explorerUrls: string[] = [];
    const txSignatures: string[] = [];
    for (const ev of run.evidence ?? []) {
      if (ev.explorerUrl) explorerUrls.push(ev.explorerUrl);
      const m = ev.explorerUrl?.match(/\/tx\/([^?]+)/);
      if (m) txSignatures.push(m[1]);
    }
    rows.push({
      runId: run.id, challengeId: run.challengeId, workflow: run.workflow,
      verification: run.verification?.overallStatus, score: run.score?.total,
      txSignatures, explorerUrls, files,
    });
  }

  const summarySrc = path.join(root, 'data', 'results', 'summary.json');
  if (fs.existsSync(summarySrc)) copyFileSafe(summarySrc, path.join(outDir, 'summary.json'));

  // methodology + prompts snapshot (transparency bundle)
  for (const f of ['SCORING_METHODOLOGY.md', 'EXPERIMENT_DESIGN.md', 'RESULTS.md', 'RUN_LOG.md']) {
    const src = path.join(root, 'docs', f);
    if (fs.existsSync(src)) copyFileSafe(src, path.join(outDir, 'methodology', f));
  }
  for (const f of ['standard.md', 'verification-first.md']) {
    const src = path.join(root, 'agents', f);
    if (fs.existsSync(src)) copyFileSafe(src, path.join(outDir, 'methodology', f));
  }

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'evidence-index.json'), JSON.stringify({ generatedAt: new Date().toISOString(), rows }, null, 2));
  console.log(`[export] ${rows.length} runs exported to submission/evidence/ (index written)`);
}

main();
