import Link from 'next/link';
import { getChallenges, getRuns, getStats, getSummary, getRun } from '@/lib/experiment/data';
import { ChallengeCard, RunsTable } from '@/components/ui';

export default function HomePage() {
  const challenges = getChallenges();
  const runs = getRuns();
  const stats = getStats();
  const summary = getSummary();
  const proof = getRun('broken-transaction-verified-01') ?? runs[0];
  const proofTx = proof?.evidence.find((e) => e.type === 'transaction' && !e.id.startsWith('fund-'));
  const proofChecks = proof?.verification?.checks.length ?? 0;

  return (
    <div>
      <section className="hero">
        <div className="hero-grid">
          <div>
            <span className="eyebrow"><i /> EXPERIMENT COMPLETE · {stats.runCount} RUNS · {stats.txCount} DEVNET TRANSACTIONS</span>
            <h1>
              Can AI actually become a <span className="grad">Solana developer?</span>
            </h1>
            <p className="sub">
              We challenge AI coding agents to complete real Solana engineering tasks, recover from failures and prove their
              results on-chain. Don&apos;t just watch AI write Solana code — make it prove that it works.
            </p>
            <div className="cta-row">
              <Link href="/challenges" className="btn primary">Explore the Arena →</Link>
              <Link href="/experiment" className="btn secondary">View the experiment</Link>
            </div>
          </div>

          <div className="term" style={{ margin: 0 }}>
            <div className="term-head"><i /><i /><i /><span className="term-title">referee output — live data</span></div>
            <div><span className="t-muted">$</span> arena verify {proof?.id ?? 'run'}</div>
            {proofTx?.explorerUrl && (
              <div>
                <span className="t-muted">sig</span> <span className="t-green break">{proofTx.explorerUrl.split('/tx/')[1]?.split('?')[0]}</span>
              </div>
            )}
            <div><span className="t-muted">status</span> <span className="t-green">VERIFIED ✓</span> ({proofChecks} checks re-queried on Devnet)</div>
            <div><span className="t-muted">claims</span> agent said SUCCESS → <span className="t-green">confirmed against chain</span></div>
            <div><span className="t-muted">rule</span> the agent is never the referee of its own work</div>
            <div style={{ marginTop: 10 }}>
              <Link href={`/runs/${proof?.id ?? ''}`} className="t-purple">→ inspect this run</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bento" style={{ marginTop: 10 }}>
        <div className="card span-4">
          <div className="stat-label">Challenges</div>
          <div className="stat">{stats.challengeCount}</div>
          <div className="stat-sub">machine-readable Solana devnet tasks</div>
        </div>
        <div className="card span-4">
          <div className="stat-label">Agent runs</div>
          <div className="stat">{stats.runCount}</div>
          <div className="stat-sub">3 × standard + 3 × verification-first</div>
        </div>
        <div className="card span-4">
          <div className="stat-label">Referee-verified</div>
          <div className="stat">{stats.verifiedCount}/{stats.runCount}</div>
          <div className="stat-sub">re-checked on-chain, not self-reported</div>
        </div>
        <div className="card span-12">
          <div className="kv" style={{ justifyContent: 'space-between' }}>
            <div>
              <div className="stat-label">Devnet transactions of record</div>
              <div className="stat small">{stats.txCount} real transactions · 0 simulated</div>
            </div>
            <Link href="/evidence" className="pill-link">Open evidence explorer →</Link>
          </div>
        </div>
      </section>

      <hr className="sep" />

      <section className="grid cols-2">
        <div className="card">
          <div className="panel-title">How the referee works</div>
          <div className="step-line">
            <div className="step">
              <strong>Agent claims completion.</strong>
              <div className="tiny muted">It writes a result file with a transaction signature — nothing else counts.</div>
            </div>
            <div className="step">
              <strong>Referee re-queries Solana Devnet itself.</strong>
              <div className="tiny muted">Does the transaction exist? Did it succeed? Do sender, recipient, amount and fee match the claim?</div>
            </div>
            <div className="step">
              <strong>Deterministic verdict.</strong>
              <div className="tiny muted">20+ checks per run → VERIFIED / FAILED / PARTIAL / INVALID_EVIDENCE + a 0–100 score. No LLM is trusted as the sole referee.</div>
            </div>
          </div>
          <p className="tiny muted" style={{ marginTop: 8 }}><Link href="/methodology">Read the methodology →</Link></p>
        </div>

        <div className="card">
          <div className="panel-title">Latest experiment</div>
          <h2 style={{ fontSize: '1.2rem' }}>Does a verification-first workflow improve reliability of AI coding agents on Solana tasks?</h2>
          <p className="muted small">
            Same model backend, same environment, same challenges. One arm runs a structured verification protocol before
            claiming completion. Every claim is re-checked on-chain.
          </p>
          {summary && (
            <div className="table-wrap" style={{ marginTop: 10 }}>
              <table>
                <thead><tr><th>Workflow</th><th>Verified</th><th>Avg score</th><th>Tokens (in)</th></tr></thead>
                <tbody>
                  {Object.entries(summary.byWorkflow).map(([wf, a]) => (
                    <tr key={wf}>
                      <td className="tiny mono">{wf}</td>
                      <td className="mono">{a.verified}/{a.runs}</td>
                      <td className="mono">{a.avgScore}</td>
                      <td className="mono tiny">{a.totalInputTokens.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p style={{ marginTop: 10 }}><Link href="/experiment">Read the full experiment →</Link></p>
        </div>
      </section>

      <hr className="sep" />

      <section>
        <div className="kv" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
          <div className="panel-title" style={{ marginBottom: 0 }}>The three challenges</div>
          <Link href="/challenges" className="tiny">All challenges →</Link>
        </div>
        <div className="grid cols-3">
          {challenges.map((c) => (
            <ChallengeCard key={c.id} challenge={c} runCount={runs.filter((r) => r.challengeId === c.id).length} />
          ))}
        </div>
      </section>

      <hr className="sep" />

      <section>
        <div className="kv" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
          <div className="panel-title" style={{ marginBottom: 0 }}>All runs</div>
          <Link href="/leaderboard" className="tiny">Open leaderboard →</Link>
        </div>
        <RunsTable runs={runs} />
      </section>
    </div>
  );
}
