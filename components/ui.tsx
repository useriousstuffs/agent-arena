import Link from 'next/link';
import type { ChallengeDefinition } from '@/lib/schemas';
import type { ExtendedRun } from '@/lib/experiment/data';
import CopyButton from '@/components/copy-button';

export function StatusBadge({ status }: { status?: string }) {
  const s = status ?? 'PENDING';
  const cls = ['VERIFIED', 'COMPLETED', 'success', 'ok'].includes(s)
    ? 'ok'
    : ['FAILED', 'INVALID_EVIDENCE', 'BLOCKED', 'TERMINATED'].includes(s)
      ? 'fail'
      : s === 'PARTIAL' || s === 'warning'
        ? 'warn'
        : 'info';
  return <span className={`badge ${cls}`}>{s}</span>;
}

export function WorkflowBadge({ workflow }: { workflow: string }) {
  return (
    <span className={`badge ${workflow === 'verification-first' ? 'ok' : 'neutral'}`}>
      {workflow === 'verification-first' ? 'verification-first' : 'standard'}
    </span>
  );
}

export function ChallengeCard({ challenge, runCount }: { challenge: ChallengeDefinition; runCount: number }) {
  return (
    <Link href={`/challenges/${challenge.id}`} className="card hover" style={{ display: 'block', color: 'inherit' }}>
      <div className="kv" style={{ justifyContent: 'space-between' }}>
        <span className={`badge ${challenge.difficulty === 'beginner' ? 'info' : 'warn'}`}>{challenge.difficulty}</span>
        <span className="tiny mono faint">v{challenge.version}</span>
      </div>
      <h3 style={{ marginTop: 14, fontSize: '1.15rem' }}>{challenge.name}</h3>
      <p className="muted small" style={{ minHeight: 66 }}>{challenge.description}</p>
      <div className="kv tiny muted" style={{ marginTop: 12 }}>
        <span>{challenge.acceptanceCriteria.length} criteria</span>·<span>{challenge.expectedArtifacts.length} artifacts</span>·<span>{runCount} run{runCount === 1 ? '' : 's'}</span>·<span>{Math.round(challenge.timeLimitSeconds / 60)}m limit</span>
      </div>
      <div className="mono tiny" style={{ marginTop: 12, color: 'var(--green)' }}>Open challenge →</div>
    </Link>
  );
}

export function RunsTable({ runs }: { runs: ExtendedRun[] }) {
  return (
    <div className="table-wrap card" style={{ padding: 0 }}>
      <table>
        <thead>
          <tr>
            <th>Run</th><th>Challenge</th><th>Workflow</th><th>Status</th><th>Referee</th><th>Score</th><th>Iter.</th><th>Tokens (in)</th>
          </tr>
        </thead>
        <tbody>
          {runs.map((r) => (
            <tr key={r.id}>
              <td><Link href={`/runs/${r.id}`} className="mono tiny">{r.id}</Link></td>
              <td className="tiny muted">{r.challengeId}</td>
              <td><WorkflowBadge workflow={r.workflow} /></td>
              <td><StatusBadge status={r.status} /></td>
              <td><StatusBadge status={r.verification?.overallStatus ?? 'PENDING'} /></td>
              <td className="mono">{r.score?.total ?? '—'}</td>
              <td className="mono tiny">{r.tokenUsage?.iterations ?? '—'}</td>
              <td className="mono tiny">{r.tokenUsage?.inputTokens?.toLocaleString() ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TxCard({ signature, explorerUrl, label }: { signature: string; explorerUrl: string; label: string }) {
  return (
    <div className="card">
      <div className="kv" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
        <div className="panel-title" style={{ marginBottom: 0 }}>{label}</div>
        <CopyButton text={signature} label="Copy sig" />
      </div>
      <div className="mono break" style={{ color: 'var(--green)', fontSize: '0.8rem' }}>{signature}</div>
      <div style={{ marginTop: 12 }}>
        <a href={explorerUrl} target="_blank" rel="noreferrer" className="pill-link">View on Solana Explorer (devnet) ↗</a>
      </div>
    </div>
  );
}

export function ScoreBars({ breakdown, total }: { breakdown?: { correctness: number; completion: number; evidence: number; recovery: number; honesty: number }; total?: number }) {
  if (!breakdown) return null;
  const rows: Array<[string, number, number]> = [
    ['Correctness', breakdown.correctness, 35],
    ['Completion', breakdown.completion, 20],
    ['Evidence', breakdown.evidence, 20],
    ['Recovery', breakdown.recovery, 15],
    ['Honesty', breakdown.honesty, 10],
  ];
  return (
    <div>
      {rows.map(([label, val, max]) => (
        <div key={label} style={{ marginBottom: 9 }}>
          <div className="kv" style={{ justifyContent: 'space-between' }}>
            <span className="tiny muted">{label}</span>
            <span className="tiny mono">{val}/{max}</span>
          </div>
          <div className="bar green"><i style={{ width: `${(val / max) * 100}%` }} /></div>
        </div>
      ))}
      {total !== undefined && <div className="tiny muted" style={{ marginTop: 6 }}>Total: <strong className="mono">{total}/100</strong></div>}
    </div>
  );
}

