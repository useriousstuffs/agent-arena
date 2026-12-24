# Challenge: First Verified Transfer (`sol-transfer-v1`)

**Difficulty:** beginner · **Version:** 1.0.0 · **Time limit:** 600s

## Objective

Perform a genuine Solana **Devnet** transfer and prove it on-chain.

The run workspace contains:

- `run.ts` — starter script (not implemented)
- `wallet.json` — an isolated, funded **Devnet-only** test wallet (JSON byte array; load with `Keypair.fromSecretKey`)
- `node_modules/` — preinstalled dependencies (`@solana/web3.js`, `tsx`)

## Task

Run from the workspace root with `npx tsx run.ts`. Your script must:

1. Load the funded wallet from `wallet.json`.
2. Generate a fresh recipient keypair.
3. Transfer exactly **0.05 SOL (50 000 000 lamports)** on Devnet.
4. Wait for the transaction to reach `confirmed` commitment.
5. Re-fetch the confirmed transaction from RPC.
6. Write `result.json` exactly matching the on-chain data (see `run.ts` header for the shape).

## Acceptance criteria (independently verified by the referee)

- A real Devnet transaction exists for the reported signature and succeeded.
- Sender = wallet public key; recipient = `result.json.recipient`; amount = 50 000 000 lamports.
- `feeLamports` equals the actual on-chain fee; `signature` matches the transaction.
- No wallet secret appears in any artifact.

The referee re-queries Devnet itself — the `status` field in your file is never trusted.

## Safety rules

Devnet only. Never print or copy secret key bytes into any artifact. Do not modify `wallet.json`.
