import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getEvents, getRun, getRuns } from '@/lib/experiment/data';
import { ScoreBars, StatusBadge, TxCard, WorkflowBadge } from '@/components/ui';
import ExecutionReplay from '@/components/execution-replay';
import ScoreRing from '@/components/score-ring';

// Pre-render every run page at build time (Vercel: static, no runtime fs needed).
export const dynamicParams = false;
export function generateStaticParams() {
  return getRuns().map((r) => ({ id: r.id }));
}

export default async function RunDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const run = getRun(id);
  if (!run) notFound();
  const events = getEvents(id);
  const v = run.verification;
  const txs = run.evidence.filter((e) => e.type === 'transaction' && e.explorerUrl);
  const challengeTx = txs.filter((e) => !e.id.startsWith('fund-'));
  const fundingTx = txs.filter((e) => e.id.startsWith('fund-'));

  return (
    <div>
      <p className="tiny" style={{ marginTop: 24 }}><Link href="/runs">← All runs</Link></p>
      <div className="kv" style={{ margin: '10px 0' }}>
        <h1 style={{ margin: 0, fontSize: '1.7rem' }} className="mono">{run.id}</h1>
        <WorkflowBadge workflow={run.workflow} />
        <StatusBadge status={run.status} />
        <StatusBadge status={v?.overallStatus ?? 'PENDING'} />
      </div>

      <div className="grid cols-2" style={{ marginTop: 14 }}>
        <div className="card">
          <div className="panel-title">Run metadata</div>
          <table>
            <tbody>
              <tr><td className="muted tiny">Challenge</td><td className="tiny"><Link href={`/challenges/${run.challengeId}`}>{run.challengeId}</Link></td></tr>
              <tr><td className="muted tiny">Agent tool</td><td className="tiny">{run.agentTool}</td></tr>
              <tr><td className="muted tiny">Model</td><td className="tiny">{run.modelName ?? 'unknown'}</td></tr>
              <tr><td className="muted tiny">Execution mode</td><td className="tiny">{run.executionMode}</td></tr>
              <tr><td className="muted tiny">Started</td><td className="tiny mono">{run.startedAt}</td></tr>
              <tr><td className="muted tiny">Completed</td><td className="tiny mono">{run.completedAt ?? '—'}</td></tr>
              <tr><td className="muted tiny">Iterations / tokens</td><td className="tiny mono">{run.tokenUsage?.iterations ?? '—'} · in {run.tokenUsage?.inputTokens?.toLocaleString() ?? '—'} · out {run.tokenUsage?.outputTokens?.toLocaleString() ?? '—'}</td></tr>
              <tr><td className="muted tiny">Run wallet</td><td className="tiny mono break">{run.walletPubkey ?? '—'}</td></tr>
              <tr><td className="muted tiny">Template hash</td><td className="tiny mono break">{run.templateHash?.slice(0, 24) ?? '—'}…</td></tr>
            </tbody>
          </table>
        </div>
        <div className="card">
          <div className="kv" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
            <div className="panel-title" style={{ marginBottom: 0 }}>Referee score</div>
            <ScoreRing total={run.score?.total} size={84} label="score" />
          </div>
          <ScoreBars breakdown={run.score?.breakdown} total={run.score?.total} />
          {v?.limitations?.length ? (
            <>
              <div className="panel-title" style={{ marginTop: 14 }}>Limitations</div>
              <ul className="tiny muted" style={{ paddingLeft: 18 }}>
                {v.limitations.map((l, i) => <li key={i}>{l}</li>)}
              </ul>
            </>
          ) : null}
        </div>
      </div>

      <div className="grid cols-2" style={{ marginTop: 16 }}>
        {challengeTx.map((t) => (
          <TxCard key={t.id} label={`Challenge transaction — ${t.verificationStatus === 'VERIFIED' ? 'referee VERIFIED' : t.verificationStatus ?? 'unverified'}`} signature={t.title.includes('…') ? t.title : t.title} explorerUrl={t.explorerUrl!} />
        ))}
        {fundingTx.map((t) => (
          <TxCard key={t.id} label="Wallet funding (bank → run wallet)" signature={t.title} explorerUrl={t.explorerUrl!} />
        ))}
      </div>

      {v && (
        <div className="card" style={{ marginTop: 16 }}>
          <div className="panel-title">Referee verification checks — overall {v.overallStatus}</div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Category</th><th>Check</th><th>Status</th><th>Detail</th></tr></thead>
              <tbody>
                {v.checks.map((c) => (
                  <tr key={c.id}>
                    <td className="tiny mono muted">{c.category}</td>
                    <td className="tiny"><strong>{c.id}</strong><div className="muted">{c.description}</div></td>
                    <td><StatusBadge status={c.status} /></td>
                    <td className="tiny mono muted break" style={{ maxWidth: 340 }}>{c.detail ?? ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {v.unsupportedClaims.length > 0 && (
            <div style={{ marginTop: 14 }}>
              <div className="panel-title">Claim verification</div>
              {v.unsupportedClaims.map((c, i) => (
                <div key={i} className="card" style={{ marginBottom: 8, background: 'var(--panel-2)' }}>
                  <div className="kv" style={{ justifyContent: 'space-between' }}>
                    <span className="tiny"><strong>Agent claim:</strong> {c.claim}</span>
                    <StatusBadge status={c.status} />
                  </div>
                  <div className="tiny muted">Referee: {c.reason}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div style={{ marginTop: 16 }}>
        <ExecutionReplay events={events} />
      </div>

      {run.agentReport && (
        <div className="card" style={{ marginTop: 16 }}>
          <div className="panel-title">Agent final report (verbatim)</div>
          <div className="term">{run.agentReport}</div>
        </div>
      )}

      {run.interventionNotes && (
        <div className="card" style={{ marginTop: 16 }}>
          <div className="panel-title">Harness intervention notes</div>
          <p className="tiny muted">{run.interventionNotes}</p>
        </div>
      )}
    </div>
  );
}
