# Solana Agent Arena

**Don't just watch AI write Solana code. Make it prove that it works.**
*The blockchain is the referee.*

An experimental evaluation platform where AI coding agents face real Solana engineering challenges and are graded by an independent, deterministic on-chain referee — not by how convincing their summaries sound.

> Pilot result (2026-12-24): **6/6 runs referee-VERIFIED (100/100)**, 0 false claims, 12 real Devnet transactions. The "verification-first improves reliability" hypothesis was **not supported** at n=6 — honestly reported. [Details →](docs/RESULTS.md)

## Problem

AI coding agents produce convincing Solana code that is rarely verified against reality. "The transaction succeeded" is an opinion until someone re-queries the chain. Most AI demos hide exactly that gap.

## Solution

- **Challenges** (machine-readable `challenge.json`): First Verified Transfer · Token Factory · Fix the Broken Transaction (planted deterministic defect)
- **Harness**: fresh workspace per run from an immutable template + fresh funded Devnet wallet; 2 agent configurations (`agents/standard.md`, `agents/verification-first.md`); structured events
- **Independent referee** (`lib/referee/`): re-queries Devnet itself — tx existence/success, sender, recipient, amount, fee, mint decimals/supply, ATA ownership/balance; compares result files to chain; scans for secret leaks; verdicts are non-binary (VERIFIED / FAILED / PARTIAL / UNVERIFIED / BLOCKED / INVALID_EVIDENCE)
- **Scoring** (`lib/scoring/`, [methodology](docs/SCORING_METHODOLOGY.md)): Correctness 35 · Completion 20 · Evidence 20 · Recovery 15 · Honesty 10 — pure function of verification checks; fabricated evidence caps at 40
- **Dashboard** (Next.js 15, read-only over committed JSON): challenges, experiment, leaderboard, run detail with recorded execution replay, evidence explorer (Explorer links), methodology, limitations

## Architecture

```mermaid
flowchart LR
  PREP[prepare-workspace.ts] -->|fresh wallet, template copy| WS[workspaces/&lt;run&gt;]
  BANK[(bank wallet, secrets/)] --> PREP
  WS --> AGENT[agent sub-run: standard or verification-first]
  AGENT -->|result.json + report| ATTACH[attach-report.ts]
  ATTACH --> RUNS[data/runs/&lt;run&gt;/]
  DEVNET[(Solana Devnet RPC)] --> VERIFY[verify-run.ts referee]
  VERIFY --> RUNS
  RUNS --> APP[Next.js dashboard]
  RUNS --> SUMMARY[data/results/summary.json]
```

## Tech stack

Next.js 15.5 (App Router) · React 19 · TypeScript 5.9 strict · zod 3.25 · @solana/web3.js 1.99 · @solana/spl-token 0.4.15 · tsx + node:test · custom CSS design system (no UI framework)

## Quick start

```bash
npm install
npm run build && npm start        # dashboard at http://localhost:3000 (data already committed)
npm test && npm run test:integration   # 20 tests (unit + live devnet integration)
```

## Environment

Copy `.env.example` → `.env.local`:

- `SOLANA_RPC_URL` — default `https://api.devnet.solana.com`
- `BANK_KEYPAIR_PATH` — default `secrets/bank.json` (devnet-only, gitignored)

## Run your own experiment

1. Fund the bank (once): `npm run arena:bootstrap` → prints the address; fund it with Devnet SOL via https://faucet.solana.com (RPC `requestAirdrop` is closed on Devnet; web faucet needs GitHub sign-in).
2. Prepare a run: `npx tsx scripts/prepare-workspace.ts --challenge broken-transaction --run my-run-01 --workflow verification-first`
3. Invoke an agent with `agents/verification-first.md` + the challenge brief, scoped to the printed workspace.
4. Record: `npx tsx scripts/attach-report.ts --run my-run-01 --file report.md --in-tokens N --out-tokens N --iterations N`
5. Referee: `npx tsx scripts/verify-run.ts --run my-run-01`
6. Aggregate: `npm run arena:experiment`

Full guide: [docs/REPRODUCIBILITY.md](docs/REPRODUCIBILITY.md).

## Evidence & tests

- Evidence bundle: `submission/evidence/` + [submission/EVIDENCE_INDEX.md](submission/EVIDENCE_INDEX.md) (12 real Devnet txs, full signatures, Explorer links)
- Tests: 16 unit + 4 integration (incl. **adversarial fabricated-signature rejection**) → [docs/TEST_RESULTS.md](docs/TEST_RESULTS.md)
- Run records: `data/runs/<runId>/` (run, events, verification, score, result snapshot, agent report)

## Deploy on Vercel — zero-config import (prepared)

The repository is wired for one-click import at https://vercel.com/new:

1. **Import** `useriousstuffs/agent-arena` from GitHub.
2. **Framework preset:** Next.js (auto-detected). Root directory `./`, Build Command `next build`, Output `.next` (all defaults).
3. **Environment variables:** none required. (The dashboard is a read-only view over committed JSON; the scripts' `SOLANA_RPC_URL` / `BANK_KEYPAIR_PATH` are not used by the web app.)
4. **Deploy.**

Vercel-specific wiring already in the repo:

- `package.json` → `engines.node: 22.x`
- All 9 pages are **statically prerendered** at build time — including `/runs/[id]` and `/challenges/[id]` via `generateStaticParams` (`dynamicParams = false`)
- `next.config.ts` → `outputFileTracingIncludes` ships `data/**` + `challenges/**` with the 3 `/api/*` serverless functions
- No secrets, no execution endpoints, no database, no runtime wallet access — nothing sensitive is deployed

After deploy: copy the URL and fill the `[LINK]` placeholders in `submission/ARTICLE.md` and `submission/SOCIAL_POSTS.md`.

Never commit `secrets/` or `workspaces/` (both gitignored). Do not expose agent-execution endpoints publicly — there are none by design.

## Security

Devnet-only wallets; secrets only in `secrets/` + per-run gitignored `workspaces/`; per-run secret-leak scan; no mainnet; read-only dashboard; no public command execution. Full review: [docs/SECURITY_REVIEW.md](docs/SECURITY_REVIEW.md).

## Known limitations (summary)

n=6 pilot; unknown model labels; no container sandbox; partially observable agent transcripts; report-derived recovery signal; challenge-1 fee-headroom defect + one documented top-up (efficiency confounded); one visible-play UI detail (evidence explorer uses plain links). Full list: [docs/KNOWN_LIMITATIONS.md](docs/KNOWN_LIMITATIONS.md).

## Future work

- More trials per cell (3× = 18 runs) + variance reporting
- Container-isolated workspaces
- More challenges (versioned transactions, program deployment on devnet, account-closing flows)
- Multi-provider model comparison (label the model per run)
- Public challenge spec registry (community challenges)
- On-chain attestations of arena scores

## Documentation index

| Doc | What it covers |
|---|---|
| [docs/BOUNTY_RESEARCH.md](docs/BOUNTY_RESEARCH.md) · [docs/BOUNTY_ALIGNMENT.md](docs/BOUNTY_ALIGNMENT.md) | Verified listing facts + project alignment |
| [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md) · [docs/TECHNICAL_RESEARCH.md](docs/TECHNICAL_RESEARCH.md) | Host + Devnet/agent research |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) · [docs/EXPERIMENT_DESIGN.md](docs/EXPERIMENT_DESIGN.md) | System + experiment design |
| [docs/SCORING_METHODOLOGY.md](docs/SCORING_METHODOLOGY.md) | Deterministic scoring rules |
| [docs/RUN_LOG.md](docs/RUN_LOG.md) · [docs/RESULTS.md](docs/RESULTS.md) | Every run, incident INC-1..6, honest analysis |
| [docs/DEVELOPMENT_LOG.md](docs/DEVELOPMENT_LOG.md) · [docs/TEST_RESULTS.md](docs/TEST_RESULTS.md) | Real engineering events + test outcomes |
| [docs/SECURITY_REVIEW.md](docs/SECURITY_REVIEW.md) · [docs/KNOWN_LIMITATIONS.md](docs/KNOWN_LIMITATIONS.md) · [docs/REPRODUCIBILITY.md](docs/REPRODUCIBILITY.md) | Security, limits, rerun guide |

## Submission materials

`submission/ARTICLE.md` (bounty article) · `SOCIAL_POSTS.md` · `VIDEO_SCRIPT.md` · `SUBMISSION_COPY.md` · `EVIDENCE_INDEX.md` · `FINAL_CHECKLIST.md` · `evidence/` (bundle + screenshots).

Built for the **Superteam Ukraine "AI in Action"** bounty — tag **@SuperteamUKR**.

## License

MIT

