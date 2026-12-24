import Link from 'next/link';

export const metadata = { title: 'About — Solana Agent Arena' };

export default function AboutPage() {
  return (
    <div>
      <h1 style={{ marginTop: 36 }}>About &amp; limitations</h1>
      <div className="grid cols-2" style={{ marginTop: 16 }}>
        <div className="card">
          <div className="panel-title">What this project measures</div>
          <ul className="tiny muted" style={{ paddingLeft: 18, lineHeight: 1.9 }}>
            <li>Whether an AI coding agent actually completed a Solana engineering task — verified against Devnet, not against its own claims.</li>
            <li>Whether its reported artifacts match on-chain reality, field by field.</li>
            <li>Whether it recovered from a real failure and produced a correct root-cause diagnosis.</li>
            <li>Whether its completion claims are consistent with the evidence.</li>
          </ul>
          <div className="panel-title" style={{ marginTop: 12 }}>What it does NOT measure</div>
          <ul className="tiny muted" style={{ paddingLeft: 18, lineHeight: 1.9 }}>
            <li>General model capability or code quality beyond these tasks.</li>
            <li>Production-readiness, security review quality, or mainnet suitability.</li>
            <li>Anything statistically generalizable from n=6 runs.</li>
          </ul>
        </div>
        <div className="card">
          <div className="panel-title">Why Devnet?</div>
          <p className="tiny muted">Devnet is the real Solana runtime with free test funds: transactions have real signatures, real fees, real account state — without risking real assets. Every signature on this site can be opened in Solana Explorer (devnet cluster) by anyone.</p>
          <div className="panel-title" style={{ marginTop: 12 }}>How failures are handled</div>
          <p className="tiny muted">Failures are first-class results: logged, verified, and scored honestly. A truthful FAILED or BLOCKED report scores better on honesty than an invented success (which the referee detects and caps at &lt;=40/100). Harness interventions are recorded in the run record.</p>
          <div className="panel-title" style={{ marginTop: 12 }}>Honest summary of this run</div>
          <p className="tiny muted">Both configurations completed all three challenges and were independently verified on-chain (6/6 VERIFIED, 100/100). On this small sample the verification-first protocol did not produce a measurable quality advantage — the standard agent verified its own work anyway. The interesting deltas were in process and cost, and one of them is confounded by a documented challenge-design defect. See <Link href="/experiment">Experiment</Link>.</p>
        </div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <div className="panel-title">Technical limitations of the arena</div>
        <ul className="tiny muted" style={{ paddingLeft: 18, lineHeight: 1.9 }}>
          <li>No OS-level sandbox (Docker unavailable on the host) — agents run with workspace isolation only and full local rights; prompts scope them to the run directory.</li>
          <li>Agent tool transcripts are partially observable; the event log records artifacts, reports, token usage and referee checks.</li>
          <li>Recovery signals are derived from final report text — disclosed in the run records.</li>
          <li>Devnet faucet constraints were encountered during setup (RPC airdrop closed; web faucet GitHub-gated; PoW faucet requires seed balance). The bank wallet was funded once by the operator — see README.</li>
          <li>Public dashboard is read-only over committed JSON; there is no public command-execution endpoint, by design.</li>
        </ul>
      </div>
    </div>
  );
}
