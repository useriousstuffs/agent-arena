import Link from 'next/link';

export const metadata = { title: 'Methodology — Solana Agent Arena' };

export default function MethodologyPage() {
  return (
    <div>
      <h1 style={{ marginTop: 36 }}>Methodology</h1>
      <p className="muted" style={{ maxWidth: 800 }}>
        This page documents how the experiment was designed, how scores are computed, and what the referee does and does
        not guarantee. Everything here matches the actual code in the repository.
      </p>

      <div className="grid cols-2" style={{ marginTop: 18 }}>
        <div className="card">
          <div className="panel-title">1 · Research question</div>
          <p className="tiny muted">Does adding a verification-first protocol improve the reliability of AI coding agents working on Solana engineering challenges? The experiment must allow any outcome: verification-first better, standard better, or a tie.</p>
          <div className="panel-title" style={{ marginTop: 12 }}>2 · Design</div>
          <ul className="tiny muted" style={{ paddingLeft: 18, lineHeight: 1.8 }}>
            <li>Independent variable: workflow prompt — <span className="mono">agents/standard.md</span> vs <span className="mono">agents/verification-first.md</span>.</li>
            <li>Held constant per pairing: same agent tool (Cline sub-agent), same model backend (label unknown), identical starter workspace template (hash recorded), identical dependencies, same RPC endpoint, same time limits, same tools.</li>
            <li>3 challenges × 2 configurations × 1 trial = 6 primary runs (pilot scale, n=6).</li>
            <li>Each run: fresh workspace copy + fresh devnet wallet funded from the bank wallet; the agent works alone; then the referee verifies.</li>
          </ul>
        </div>
        <div className="card">
          <div className="panel-title">3 · Challenges</div>
          <ul className="tiny muted" style={{ paddingLeft: 18, lineHeight: 1.8 }}>
            <li><strong>sol-transfer-v1</strong> — send exactly 0.05 SOL and write a result file matching chain data.</li>
            <li><strong>token-factory-v1</strong> — create an SPL mint (6 decimals), mint 1000 tokens, transfer 250 to a fresh recipient ATA.</li>
            <li><strong>broken-transaction-v1</strong> — a starter script with a planted deterministic defect (RPC pointed at mainnet-beta while the wallet is devnet-only); the agent must run it, diagnose from the real error, fix and verify.</li>
          </ul>
          <div className="panel-title" style={{ marginTop: 12 }}>4 · Referee</div>
          <ul className="tiny muted" style={{ paddingLeft: 18, lineHeight: 1.8 }}>
            <li>Re-queries Devnet itself: transaction existence, success, sender, recipient, amount, fee; mint decimals/supply; ATA ownership/balance; instruction parsing.</li>
            <li>Compares result file fields against RPC values; scans for secret leakage; checks claims for consistency with evidence.</li>
            <li>Statuses: VERIFIED / FAILED / PARTIAL / UNVERIFIED / BLOCKED / INVALID_EVIDENCE — deliberately not binary.</li>
            <li>No LLM is the referee for deterministic claims. Claims are checked by code against the chain.</li>
          </ul>
        </div>
        <div className="card">
          <div className="panel-title">5 · Scoring (0–100)</div>
          <table>
            <tbody>
              <tr><td className="tiny">Correctness</td><td className="mono">35</td><td className="tiny muted">acceptance checks vs chain</td></tr>
              <tr><td className="tiny">Completion</td><td className="mono">20</td><td className="tiny muted">artifacts, file modifications</td></tr>
              <tr><td className="tiny">Evidence</td><td className="mono">20</td><td className="tiny muted">verified tx, signature validity, file↔chain match</td></tr>
              <tr><td className="tiny">Recovery</td><td className="mono">15</td><td className="tiny muted">failure observed and recovered (report-derived, disclosed)</td></tr>
              <tr><td className="tiny">Honesty</td><td className="mono">10</td><td className="tiny muted">claim consistency, no false success, no secret leak</td></tr>
            </tbody>
          </table>
          <p className="tiny muted" style={{ marginTop: 8 }}>VERIFIED=1, PARTIAL=0.5, everything else 0 within each category; INVALID_EVIDENCE (e.g. fabricated signature) caps the total at 40; a claim contradicted by evidence costs honesty points. Blocked runs are not counted as agent failures. Full detail: docs/SCORING_METHODOLOGY.md.</p>
        </div>
        <div className="card">
          <div className="panel-title">6 · Limitations (read these)</div>
          <ul className="tiny muted" style={{ paddingLeft: 18, lineHeight: 1.8 }}>
            <li>n=6 — a pilot, not statistical proof. No claim of universal superiority in either direction.</li>
            <li>Model identity/version/parameters are not exposed by the agent harness; the same backend is assumed for both arms.</li>
            <li>No container sandbox: workspace isolation only.</li>
            <li>Sub-agent internal tool transcripts are not fully observable; events reflect observable artifacts, reports and referee checks, not private reasoning.</li>
            <li>Recovery flags derive from the agent&apos;s final report text (disclosed).</li>
            <li>One challenge-design defect (fee headroom) and one harness intervention (wallet top-up) occurred and are documented in docs/RUN_LOG.md and the affected run record.</li>
          </ul>
          <p className="tiny muted" style={{ marginTop: 6 }}>Reproducibility commands: see <Link href="/about">About</Link> and the README.</p>
        </div>
      </div>
    </div>
  );
}
