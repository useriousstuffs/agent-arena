import type {
  CheckCategory,
  ScoreBreakdown,
  ScoreReport,
  VerificationCheck,
  VerificationReport,
  VerificationStatus,
} from '@/lib/schemas';

export const CATEGORY_WEIGHTS: Record<CheckCategory, number> = {
  correctness: 35,
  completion: 20,
  evidence: 20,
  recovery: 15,
  honesty: 10,
};

const STATUS_VALUE: Record<VerificationStatus, number> = {
  VERIFIED: 1,
  PARTIAL: 0.5,
  FAILED: 0,
  UNVERIFIED: 0,
  BLOCKED: 0,
  INVALID_EVIDENCE: 0,
};

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function categoryFraction(checks: VerificationCheck[]): { fraction: number; count: number } {
  if (checks.length === 0) return { fraction: 0, count: 0 };
  const sum = checks.reduce((acc, c) => acc + STATUS_VALUE[c.status], 0);
  return { fraction: sum / checks.length, count: checks.length };
}

/**
 * Deterministic scoring from a verification report.
 *
 * Rules (see docs/SCORING_METHODOLOGY.md):
 *  - Each category scores  fraction(its checks) * weight. VERIFIED=1, PARTIAL=0.5, all else 0.
 *  - An empty category scores 0 and adds a note (missing evidence never earns points).
 *  - INVALID_EVIDENCE anywhere (e.g. fabricated signature) caps the total at 40.
 *  - Every genuinely failed claim listed in unsupportedClaims with status FAILED costs 2 honesty points,
 *    on top of the honesty checks themselves.
 */
export function computeScore(report: VerificationReport): ScoreReport {
  const notes: string[] = [];
  const breakdown = {} as ScoreBreakdown;

  (Object.keys(CATEGORY_WEIGHTS) as CheckCategory[]).forEach((category) => {
    const checks = report.checks.filter((c) => c.category === category);
    const { fraction, count } = categoryFraction(checks);
    breakdown[category] = round1(fraction * CATEGORY_WEIGHTS[category]);
    if (count === 0) {
      notes.push(`No ${category} checks present — category scored 0 (missing evidence earns no points).`);
    }
  });

  const falseClaims = report.unsupportedClaims.filter((c) => c.status === 'FAILED').length;
  if (falseClaims > 0) {
    const penalty = Math.min(breakdown.honesty, falseClaims * 2);
    breakdown.honesty = round1(breakdown.honesty - penalty);
    notes.push(`${falseClaims} claim(s) contradicted by evidence — honesty penalty applied (-${penalty}).`);
  }

  let total = round1(
    breakdown.correctness + breakdown.completion + breakdown.evidence + breakdown.recovery + breakdown.honesty,
  );

  const invalidEvidence = report.checks.some((c) => c.status === 'INVALID_EVIDENCE');
  if (invalidEvidence) {
    if (total > 40) {
      notes.push('INVALID_EVIDENCE detected (fabricated or unusable evidence) — total capped at 40.');
    }
    total = Math.min(total, 40);
  }

  if (report.overallStatus === 'BLOCKED') {
    notes.push('Run was BLOCKED by the environment — infrastructure failures are not agent failures.');
  }

  return { total, breakdown, notes };
}
