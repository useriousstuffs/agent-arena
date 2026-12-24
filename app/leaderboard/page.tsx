import Link from 'next/link';
import { getRuns, getSummary } from '@/lib/experiment/data';
import { StatusBadge, WorkflowBadge } from '@/components/ui';
import ScoreRing from '@/components/score-ring';

export const metadata = { title: 'Leaderboard — Solana Agent Arena' };

export default function LeaderboardPage() {
  const runs = getRuns();
  const summary = getSummary();
  const ranked = [...runs].sort((a, b) => (b.score?.total ?? 0) - (a.score?.total ?? 0) || a.id.localeCompare(b.id));
  const podium = ranked.slice(0, 3);

  return (
    <div>
      <div style={{ marginTop: 40, marginBottom: 6 }}>
        <span className="eyebrow"><i /> REFEREE-SCORED · DETERMINISTIC</span>
        <h1 style={{ fontSize: '2.2rem', marginTop: 14 }}>Agent leaderboard</h1>
        <p className="muted" style={{ maxWidth: 760 }}>
          Ranked by referee score (0–100), computed deterministically from on-chain verification checks — not from how
          convincing the agent&apos;s report sounds. With n=6 runs this board compares workflows, not general model capability.
        </p>
      </div>

      <div className="grid cols-3" style={{ marginTop: 22 }}>
        {podium.map((r, i) => (
          <Link key={r.id} href={`/runs/${r.id}`} className="card hover" style={{ color: 'inherit', display: 'flex', gap: 16, alignItems: 'center' }}>
            <ScoreRing total={r.score?.total} size={86} label={i === 0 ? '#1' : i === 1 ? '#2' : '#3'} />
            <div style={{ minWidth: 0 }}>
              <div className="mono tiny break" style={{ color: 'var(--text)' }}>{r.id}</div>
              <div className="kv" style={{ marginTop: 6 }}>
                <WorkflowBadge workflow={r.workflow} />
                <StatusBadge status={r.verification?.overallStatus ?? 'PENDING'} />
              </div>
              <div className="tiny muted" style={{ marginTop: 6 }}>{r.challengeId}</div>
            </div>
          </Link>
        ))}
      </div>

      {summary && (
        <div className="grid cols-2" style={{ marginTop: 16 }}>
          {Object.entries(summary.byWorkflow).map(([wf, a]) => (
            <div className="card" key={wf}>
              <div className="kv" style={{ justifyContent: 'space-between' }}>
                <strong><WorkflowBadge workflow={wf} /></strong>
                <span className="stat small">{a.avgScore}/100 avg</span>
              </div>
              <div className="bar green" style={{ marginTop: 10 }}><i style={{ width: `${a.avgScore}%` }} /></div>
              <div className="kv tiny muted" style={{ marginTop: 10 }}>
                <span>verified {a.verified}/{a.runs}</span>·<span>false claims {a.falseClaims}</span>·<span>correctness {a.avgCorrectness}/35</span>·<span>evidence {a.avgEvidence}/20</span>·<span>honesty {a.avgHonesty}/10</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="table-wrap card" style={{ padding: 0, marginTop: 16 }}>
        <table>
          <thead>
            <tr><th>#</th><th>Run</th><th>Challenge</th><th>Workflow</th><th>Score</th><th>Referee</th><th>False claims</th><th>Iterations</th></tr>
          </thead>
          <tbody>
            {ranked.map((r, i) => (
              <tr key={r.id}>
                <td className="mono faint">{i + 1}</td>
                <td><Link href={`/runs/${r.id}`} className="mono tiny">{r.id}</Link></td>
                <td className="tiny muted">{r.challengeId}</td>
                <td><WorkflowBadge workflow={r.workflow} /></td>
                <td className="mono">{r.score?.total ?? '—'}</td>
                <td><StatusBadge status={r.verification?.overallStatus ?? 'PENDING'} /></td>
                <td className="mono">{r.verification ? r.verification.unsupportedClaims.filter((c) => c.status === 'FAILED').length : '—'}</td>
                <td className="mono tiny">{r.tokenUsage?.iterations ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="tiny muted" style={{ marginTop: 14 }}>
        Runs without a referee verdict are not ranked. A blocked run (infrastructure failure) is marked BLOCKED and is not
        counted as an agent failure. See the <Link href="/methodology">methodology</Link> for the scoring rules.
      </p>
    </div>
  );
}

