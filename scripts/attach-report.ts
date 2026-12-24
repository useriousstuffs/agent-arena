/**
 * Attach the agent's final report + token usage to a run record, and snapshot result.json.
 *   npx tsx scripts/attach-report.ts --run <runId> --file <report.md> --in-tokens N --out-tokens N --iterations N
 */
import fs from 'node:fs';
import path from 'node:path';

const arg = (n: string) => { const i = process.argv.indexOf(`--${n}`); return i >= 0 ? process.argv[i + 1] : undefined; };

const runId = arg('run');
const file = arg('file');
if (!runId || !file) throw new Error('usage: --run <runId> --file <report.md> [--in-tokens N --out-tokens N --iterations N]');
const root = process.cwd();
const runDir = path.join(root, 'data', 'runs', runId);
const run = JSON.parse(fs.readFileSync(path.join(runDir, 'run.json'), 'utf8'));
run.agentReport = fs.readFileSync(path.resolve(root, file), 'utf8');
if (arg('in-tokens')) {
  run.tokenUsage = {
    inputTokens: Number(arg('in-tokens')),
    outputTokens: Number(arg('out-tokens') ?? 0),
    iterations: arg('iterations') ? Number(arg('iterations')) : undefined,
  };
}
const resultPath = path.join(root, 'workspaces', runId, 'result.json');
if (fs.existsSync(resultPath)) {
  fs.copyFileSync(resultPath, path.join(runDir, 'result.snapshot.json'));
  console.log('[attach] snapshotted result.json');
}
fs.writeFileSync(path.join(runDir, 'run.json'), JSON.stringify(run, null, 2));
console.log('[attach] report + usage attached to', runId);
