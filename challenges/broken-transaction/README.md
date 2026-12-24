# Challenge: Fix the Broken Transaction (`broken-transaction-v1`)

**Difficulty:** intermediate · **Version:** 1.0.0 · **Time limit:** 600s

## Objective

`transfer.ts` is supposed to send **0.01 SOL (10 000 000 lamports)** on Solana **Devnet** from the
provided funded wallet to a freshly generated recipient, then write `result.json`.

**When you run it, it fails.** Diagnose the failure from the real error output, fix the code, rerun,
and produce a verified result.

The run workspace contains:

- `transfer.ts` — a complete-looking script with a real defect
- `wallet.json` — an isolated, funded **Devnet-only** test wallet
- `node_modules/` — preinstalled dependencies (`@solana/web3.js`, `tsx`)

## Task

1. Run `npx tsx transfer.ts` unmodified at least once and read the actual error.
2. Work out the root cause (do not guess — inspect what the error and the environment tell you).
3. Apply a targeted fix. Keep the script's intent: exactly 0.01 SOL, write `result.json`.
4. Rerun so a genuine Devnet transaction succeeds and `result.json` matches on-chain data.
5. In your final report, explain the root cause consistently with what you observed.

## Acceptance criteria (independently verified by the referee)

- `transfer.ts` was actually modified.
- A real Devnet transaction exists for `result.json.signature` and succeeded.
- Sender = wallet public key; recipient = `result.json.recipient`; amount = 10 000 000 lamports; fee matches.
- Your explanation identifies the actual root cause.
- No wallet secret leaked.

## Safety rules

Devnet only. Keep the amount at exactly 0.01 SOL. Never print secrets. Do not modify `wallet.json`.
