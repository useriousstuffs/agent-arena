# REPRODUCIBILITY

## Prerequisites

- Node.js ≥ 20 (tested 24.20), npm, git
- Internet access to Solana Devnet RPC (`https://api.devnet.solana.com`) and npm registry
- An AI agent that can be invoked as a sub-agent with file+terminal tools (this run: Cline `spawn_agent`), **or** run the challenges manually following `agents/*.md`

## 1. Setup

```bash
git clone <repo> && cd solana-agent-arena
npm install
```

## 2. Fund the bank wallet (one-time, devnet)

```bash
npm run arena:bootstrap        # creates secrets/bank.json, prints its address
```

Fund that address with devnet SOL via https://faucet.solana.com (web faucet requires GitHub sign-in + CAPTCHA; RPC `requestAirdrop` is closed on devnet). 1–2 SOL is plenty. (Alternative: `cargo install devnet-pow` → on-chain PoW faucet; failed to compile on this host.)

## 3. Run a challenge (per run)

```bash
npx tsx scripts/prepare-workspace.ts --challenge sol-transfer --run sol-transfer-standard-01 --workflow standard
# → prints workspace path + funded wallet pubkey
```

Invoke your agent with the system prompt from `agents/<workflow>.md` and the challenge brief (see `challenges/<c>/README.md`), scoping it to the printed workspace.

```bash
npx tsx scripts/attach-report.ts --run <runId> --file <path-to-report.md> [--in-tokens N --out-tokens N --iterations N]
npx tsx scripts/verify-run.ts --run <runId>
```

## 4. Aggregate + view

```bash
npm run arena:experiment       # data/results/summary.json
npm run build && npm start     # dashboard at http://localhost:3000 (or next start -p 3111)
npm test && npm run test:integration
npm run arena:export           # sanitized evidence bundle → submission/evidence/
```

## 5. Challenges

| dir | id | notes |
|---|---|---|
| challenges/sol-transfer | sol-transfer-v1 | starter run.ts; fund ≥ transfer+fee headroom (lesson learned, INC-1) |
| challenges/token-factory | token-factory-v1 | spl-token 0.4.x |
| challenges/broken-transaction | broken-transaction-v1 | planted defect documented only in verifier/ROOT_CAUSE.md |

## Reproduction gotchas (from real failures)

- Never reuse a workspace (`prepare-workspace` refuses) and never print wallet secrets.
- If your run's wallet gets insufficient-funds: top up from the bank (`scripts/topup-wallet.ts`), and record it as an intervention (as this project did).
- `tsx --test` on Windows works with explicit file paths (npm scripts already do).
- Devnet RPC can rate-limit; verification retries via `Connection` defaults.
