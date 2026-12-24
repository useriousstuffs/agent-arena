/**
 * Prepare an isolated run workspace.
 *   npx tsx scripts/prepare-workspace.ts --challenge sol-transfer --run sol-transfer-standard-01 --workflow standard
 * Copies the immutable starter, junctions node_modules, creates + funds a FRESH devnet wallet,
 * and records template hash / funding tx / initial events into data/runs/<runId>/.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';
import { Keypair, LAMPORTS_PER_SOL, SystemProgram, Transaction, sendAndConfirmTransaction } from '@solana/web3.js';
import { ChallengeDefinitionSchema, WorkflowSchema, type ExecutionEvent } from '../lib/schemas';
import { getConnection, explorerTxUrl } from '../lib/solana/rpc';

const arg = (name: string) => { const i = process.argv.indexOf(`--${name}`); return i >= 0 ? process.argv[i + 1] : undefined; };
const sha256 = (b: Buffer | string) => crypto.createHash('sha256').update(b).digest('hex');

function walk(dir: string, base = dir): { rel: string; full: string }[] {
  const out: { rel: string; full: string }[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isSymbolicLink()) continue; // skip node_modules junction
    const full = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name === 'node_modules') continue; out.push(...walk(full, base)); }
    else out.push({ rel: path.relative(base, full).replaceAll('\\', '/'), full });
  }
  return out;
}

async function main() {
  const root = process.cwd();
  const challengeKey = arg('challenge');
  const runId = arg('run');
  const workflow = WorkflowSchema.parse(arg('workflow'));
  if (!challengeKey || !runId) throw new Error('usage: --challenge <dir> --run <runId> --workflow standard|verification-first');
  if (!/^[a-z0-9-]+$/.test(runId)) throw new Error('runId must be lowercase kebab-case');

  const challengeDir = path.join(root, 'challenges', challengeKey);
  const challenge = ChallengeDefinitionSchema.parse(JSON.parse(fs.readFileSync(path.join(challengeDir, 'challenge.json'), 'utf8')));
  const wsDir = path.join(root, 'workspaces', runId);
  if (fs.existsSync(wsDir)) throw new Error(`workspace already exists (never reuse): ${wsDir}`);

  fs.mkdirSync(wsDir, { recursive: true });
  fs.cpSync(path.join(challengeDir, 'starter'), wsDir, { recursive: true });
  fs.symlinkSync(path.join(root, 'node_modules'), path.join(wsDir, 'node_modules'), 'junction');

  const starterHashes: Record<string, string> = {};
  for (const f of walk(wsDir)) starterHashes[f.rel] = sha256(fs.readFileSync(f.full));
  const templateHash = sha256(JSON.stringify(Object.entries(starterHashes).sort()));

  const conn = getConnection();
  const bank = Keypair.fromSecretKey(Uint8Array.from(JSON.parse(
    fs.readFileSync(path.resolve(root, process.env.BANK_KEYPAIR_PATH || 'secrets/bank.json'), 'utf8'))));
  const wallet = Keypair.generate();
  fs.writeFileSync(path.join(wsDir, 'wallet.json'), JSON.stringify(Array.from(wallet.secretKey)), { mode: 0o600 });

  const fundLamports = Number(arg('fund-lamports') ?? 50_000_000);
  const bankBalance = await conn.getBalance(bank.publicKey);
  if (bankBalance < fundLamports + 100_000) throw new Error(`bank too low: ${bankBalance / LAMPORTS_PER_SOL} SOL — mine devnet-pow first`);
  const tx = new Transaction().add(SystemProgram.transfer({ fromPubkey: bank.publicKey, toPubkey: wallet.publicKey, lamports: fundLamports }));
  const fundingSig = await sendAndConfirmTransaction(conn, tx, [bank], { commitment: 'confirmed' });
  console.log(`[prepare] funded ${wallet.publicKey.toBase58()} ${fundLamports / LAMPORTS_PER_SOL} SOL: ${fundingSig}`);

  const runDir = path.join(root, 'data', 'runs', runId);
  fs.mkdirSync(runDir, { recursive: true });
  const now = new Date().toISOString();
  let gitCommit: string | undefined;
  try { gitCommit = execSync('git rev-parse HEAD', { cwd: root }).toString().trim(); } catch { /* no commits yet */ }

  fs.writeFileSync(path.join(runDir, 'run.json'), JSON.stringify({
    id: runId, challengeId: challenge.id, workflow,
    agentTool: 'Cline sub-agent (spawn_agent)',
    modelName: 'unknown — same backend for both configurations',
    executionMode: 'automated', status: 'PENDING', startedAt: now, templateHash, gitCommit,
    envVersion: 'env-2026-12-24 (node v24.20.0, @solana/web3.js 1.99.0, Windows/PowerShell)',
    walletPubkey: wallet.publicKey.toBase58(),
    funding: { signature: fundingSig, lamports: fundLamports, explorerUrl: explorerTxUrl(fundingSig) },
    starterHashes,
    limitations: [
      'No OS-level sandbox (Docker unavailable) — workspace isolation only.',
      'Sub-agent tool-level transcript not fully observable; events reflect artifacts, reports and referee checks.',
    ],
  }, null, 2));

  const events: ExecutionEvent[] = [
    { eventId: 'evt-001', runId, timestamp: now, type: 'RUN_STARTED', title: 'Run prepared', description: `challenge=${challenge.id} workflow=${workflow}`, status: 'ok', evidenceRefs: [] },
    { eventId: 'evt-002', runId, timestamp: now, type: 'CHALLENGE_LOADED', title: `Challenge loaded: ${challenge.name}`, description: `v${challenge.version}, limit ${challenge.timeLimitSeconds}s`, status: 'ok', evidenceRefs: [] },
    { eventId: 'evt-003', runId, timestamp: now, type: 'WORKSPACE_CREATED', title: 'Workspace created from immutable starter', description: `templateHash=${templateHash.slice(0, 16)}… wallet funded ${fundLamports / LAMPORTS_PER_SOL} SOL (tx ${fundingSig.slice(0, 16)}…)`, status: 'ok', evidenceRefs: [`funding:${fundingSig}`] },
  ];
  fs.writeFileSync(path.join(runDir, 'events.json'), JSON.stringify(events, null, 2));

  console.log(`[prepare] workspace: ${wsDir}`);
  console.log(`[prepare] run record: ${path.join(runDir, 'run.json')}`);
  console.log(`[prepare] wallet pubkey: ${wallet.publicKey.toBase58()}`);
  console.log(`[prepare] NEXT: invoke the ${workflow} agent, then: npx tsx scripts/verify-run.ts --run ${runId}`);
}

main().catch((e) => { console.error('[prepare] fatal:', e); process.exit(1); });
