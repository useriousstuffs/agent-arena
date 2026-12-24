import Link from 'next/link';
import { getRuns, getSummary } from '@/lib/experiment/data';
import { StatusBadge, WorkflowBadge } from '@/components/ui';

export const metadata = { title: 'Experiment — Solana Agent Arena' };

export default function ExperimentPage() {
  const summary = getSummary();
  const runs = getRuns();
  const challenges = Array.from(new Set(runs.map((r) => r.challengeId)));
  const std = summary?.byWorkflow['standard'];
  const vf = summary?.byWorkflow['verification-first'];

  return (
    <div>
      <h1 style={{ marginTop: 36 }}>The experiment</h1>
      <p className="muted" style={{ maxWidth: 820 }}>
        <strong>Research question:</strong> Does adding a verification-first protocol improve the reliability of AI coding
        agents working on Solana engineering challenges? The experiment was designed so that either outcome — and honestly,
        a tie — was possible.
      </p>

      <div className="grid cols-2" style={{ marginTop: 18 }}>
        <div className="card">
          <div className="panel-title">Design</div>
          <table>
            <tbody>
              <tr><td className="muted tiny">Independent variable</td><td className="tiny">workflow configuration (standard vs verification-first prompt)</td></tr>
              <tr><td className="muted tiny">Held constant</td><td className="tiny">agent tool (Cline sub-agent), model backend (same, unknown label), starter code, dependencies, documentation access, terminal permissions, RPC endpoint, time limit</td></tr>
              <tr><td className="muted tiny">Challenges</td><td className="tiny">3 (SOL transfer · SPL token factory · broken-transaction repair)</td></tr>
              <tr><td className="muted tiny">Trials</td><td className="tiny">1 per configuration per challenge (6 primary runs, n=6) — small sample, stated openly</td></tr>
              <tr><td className="muted tiny">Ground truth</td><td className="tiny">independent referee re-querying Solana Devnet; agent claims never trusted</td></tr>
            </tbody>
          </table>
        </div>
        <div className="card">
          <div className="panel-title">Observed results</div>
          {std && vf ? (
            <table>
              <thead><tr><th>Metric</th><th>Standard</th><th>Verification-first</th></tr></thead>
              <tbody>
                <tr><td className="tiny">Runs</td><td className="mono">{std.runs}</td><td className="mono">{vf.runs}</td></tr>
                <tr><td className="tiny">Referee-verified</td><td className="mono">{std.verified}/{std.runs}</td><td className="mono">{vf.verified}/{vf.runs}</td></tr>
                <tr><td className="tiny">Avg score /100</td><td className="mono">{std.avgScore}</td><td className="mono">{vf.avgScore}</td></tr>
                <tr><td className="tiny">False success claims</td><td className="mono">{std.falseClaims}</td><td className="mono">{vf.falseClaims}</td></tr>
                <tr><td className="tiny">Total iterations</td><td className="mono">{std.totalIterations}</td><td className="mono">{vf.totalIterations}</td></tr>
                <tr><td className="tiny">Total input tokens</td><td className="mono">{std.totalInputTokens.toLocaleString()}</td><td className="mono">{vf.totalInputTokens.toLocaleString()}</td></tr>
              </tbody>
            </table>
          ) : <p className="tiny muted">Summary not generated yet (run <span className="mono">npm run arena:experiment</span>).</p>}
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <div className="panel-title">Per-challenge comparison (paired runs)</div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Challenge</th><th>Standard</th><th>Verification-first</th><th>Verdict</th></tr></thead>
            <tbody>
              {challenges.map((cid) => {
                const a = runs.find((r) => r.challengeId === cid && r.workflow === 'standard');
                const b = runs.find((r) => r.challengeId === cid && r.workflow === 'verification-first');
                return (
                  <tr key={cid}>
                    <td className="tiny mono">{cid}</td>
                    <td>{a ? <Link href={`/runs/${a.id}`} className="tiny">{a.score?.total}/100 <StatusBadge status={a.verification?.overallStatus} /></Link> : '—'}</td>
                    <td>{b ? <Link href={`/runs/${b.id}`} className="tiny">{b.score?.total}/100 <StatusBadge status={b.verification?.overallStatus} /></Link> : '—'}</td>
                    <td className="tiny muted">{a && b && a.verification?.overallStatus === b.verification?.overallStatus ? 'tie — both verified on-chain' : 'differs'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid cols-2" style={{ marginTop: 16 }}>
        <div className="card">
          <div className="panel-title">Findings (honest)</div>
          <ul className="tiny" style={{ paddingLeft: 18, lineHeight: 1.9 }}>
            <li>Both arms completed all three challenges with genuine on-chain results: <strong>6/6 referee-VERIFIED, 100/100</strong>. No false success claims were observed in either arm.</li>
            <li>The standard arm spontaneously self-verified too (e.g., wrote its own 23-check verify script). On small well-scoped tasks, modern agents do not need a protocol to check their work.</li>
            <li>Efficiency comparison is <strong>confounded</strong>: the first standard run faced a challenge-design defect (wallet = exact transfer amount, no fee headroom) and spent 8.68M input tokens mining the on-chain PoW faucet to recover; the verification-first wallet was later topped up by the harness (documented intervention). Excluding that run, token usage is comparable and not clearly better in either arm.</li>
            <li>Sample size is 6 — this is a pilot, not statistical proof of anything.</li>
          </ul>
          <p className="tiny muted">Full methodology, scoring, and limitations: <Link href="/methodology">Methodology</Link>.</p>
        </div>
        <div className="card">
          <div className="panel-title">Token usage per run (input tokens)</div>
          {runs.map((r) => {
            const max = Math.max(...runs.map((x) => x.tokenUsage?.inputTokens ?? 1), 1);
            return (
              <div key={r.id} style={{ marginBottom: 10 }}>
                <div className="kv" style={{ justifyContent: 'space-between' }}>
                  <Link href={`/runs/${r.id}`} className="tiny mono">{r.id}</Link>
                  <span className="tiny mono">{(r.tokenUsage?.inputTokens ?? 0).toLocaleString()}</span>
                </div>
                <div className="bar"><i style={{ width: `${((r.tokenUsage?.inputTokens ?? 0) / max) * 100}%`, background: r.workflow === 'verification-first' ? 'linear-gradient(90deg,#0e9f6e,#14f195)' : 'linear-gradient(90deg,#6d28d9,#9945ff)' }} /></div>
              </div>
            );
          })}
          <div className="kv tiny muted"><span><WorkflowBadge workflow="standard" /></span> standard · <span><WorkflowBadge workflow="verification-first" /></span> verification-first</div>
        </div>
      </div>
    </div>
  );
}
