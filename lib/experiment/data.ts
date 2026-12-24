import fs from 'node:fs';
import path from 'node:path';
import {
  AgentRunSchema,
  ChallengeDefinitionSchema,
  ExecutionEventSchema,
  type AgentRun,
  type ChallengeDefinition,
  type ExecutionEvent,
} from '@/lib/schemas';

const ROOT = process.cwd();

export interface ExtendedRun extends AgentRun {
  walletPubkey?: string;
  funding?: { signature: string; lamports: number; explorerUrl: string };
  templateHash?: string;
}

export function getChallenges(): ChallengeDefinition[] {
  const dir = path.join(ROOT, 'challenges');
  return fs
    .readdirSync(dir)
    .map((name) => {
      const p = path.join(dir, name, 'challenge.json');
      if (!fs.existsSync(p)) return null;
      try { return ChallengeDefinitionSchema.parse(JSON.parse(fs.readFileSync(p, 'utf8'))); } catch { return null; }
    })
    .filter((c): c is ChallengeDefinition => c !== null)
    .sort((a, b) => a.id.localeCompare(b.id));
}

export function getChallenge(id: string): ChallengeDefinition | null {
  return getChallenges().find((c) => c.id === id) ?? null;
}

export function getRuns(): ExtendedRun[] {
  const dir = path.join(ROOT, 'data', 'runs');
  if (!fs.existsSync(dir)) return [];
  const runs: ExtendedRun[] = [];
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name, 'run.json');
    if (!fs.existsSync(p)) continue;
    try {
      const raw = JSON.parse(fs.readFileSync(p, 'utf8'));
      const parsed = AgentRunSchema.parse(raw);
      runs.push({ ...parsed, walletPubkey: raw.walletPubkey, funding: raw.funding, templateHash: raw.templateHash } as ExtendedRun);
    } catch { /* skip malformed */ }
  }
  return runs.sort((a, b) => a.challengeId.localeCompare(b.challengeId) || a.workflow.localeCompare(b.workflow));
}

export function getRun(id: string): ExtendedRun | null {
  return getRuns().find((r) => r.id === id) ?? null;
}

export function getEvents(id: string): ExecutionEvent[] {
  const p = path.join(ROOT, 'data', 'runs', id, 'events.json');
  if (!fs.existsSync(p)) return [];
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8')).map((e: unknown) => ExecutionEventSchema.parse(e));
  } catch { return []; }
}

export interface Summary {
  generatedAt: string;
  rows: Array<{
    id: string; challengeId: string; workflow: string; status: string;
    verification?: string; score?: number; correctness?: number; completion?: number;
    evidence?: number; recovery?: number; honesty?: number;
    inputTokens?: number; outputTokens?: number; iterations?: number;
  }>;
  byWorkflow: Record<string, {
    runs: number; verified: number; avgScore: number; avgCorrectness: number;
    avgEvidence: number; avgHonesty: number; falseClaims: number;
    totalInputTokens: number; totalOutputTokens: number; totalIterations: number;
  }>;
}

export function getSummary(): Summary | null {
  const p = path.join(ROOT, 'data', 'results', 'summary.json');
  if (!fs.existsSync(p)) return null;
  try { return JSON.parse(fs.readFileSync(p, 'utf8')) as Summary; } catch { return null; }
}

export function getEvidenceIndex() {
  const out: Array<{
    id: string; runId: string; challengeId: string; workflow: string; type: string;
    title: string; source: string; timestamp: string; verificationStatus?: string; explorerUrl?: string;
  }> = [];
  for (const run of getRuns()) {
    for (const ev of run.evidence) {
      out.push({
        id: ev.id, runId: run.id, challengeId: run.challengeId, workflow: run.workflow,
        type: ev.type, title: ev.title, source: ev.source, timestamp: ev.timestamp,
        verificationStatus: ev.verificationStatus, explorerUrl: ev.explorerUrl,
      });
    }
  }
  return out.sort((a, b) => a.runId.localeCompare(b.runId));
}

export function getStats() {
  const runs = getRuns();
  const verified = runs.filter((r) => r.verification?.overallStatus === 'VERIFIED').length;
  const txCount = runs.reduce((acc, r) => acc + r.evidence.filter((e) => e.type === 'transaction').length, 0);
  return { runCount: runs.length, verifiedCount: verified, challengeCount: getChallenges().length, txCount };
}
