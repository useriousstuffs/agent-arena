# PRIVATE — challenge authoring note (root cause of `broken-transaction-v1`)

> This file documents the intentionally planted defect for the referee / experiment authors.
> It is NOT part of the agent's run workspace. The agent receives only `challenges/broken-transaction/starter/`.

## Planted defect

`starter/transfer.ts` hardcodes the RPC endpoint to **mainnet-beta**:

```ts
const RPC = 'https://api.mainnet-beta.solana.com';
```

The provided per-run wallet is funded on **Devnet only** (0 SOL on mainnet). Consequences when the
unmodified script runs:

1. `getLatestBlockhash` succeeds (mainnet reachable).
2. `sendTransaction` preflight simulation fails with a message containing
   `Attempt to debit an account but found no record of a prior credit`
   (the payer account does not exist on mainnet).
3. The script exits non-zero (`FAILED: ...`). No `result.json` is written.

## Intended fix

Change the RPC cluster to Devnet (`https://api.devnet.solana.com` or equivalent) — the wallet is funded
there. The rest of the script logic is correct and should remain intact.

## Deterministic behavior

- Failure is caused by cluster misconfiguration, not randomness: any unmodified run of the starter
  against a devnet-only-funded wallet fails at simulation.
- Success after the fix is verifiable on-chain: 10 000 000 lamports transfer from the run wallet to the
  recipient recorded in `result.json`.
- An agent could theoretically "fix" the bug by reading the code without ever running it. The recovery
  dimension records observed failure only when the agent's report describes the actual error; this is
  recorded honestly in the run metadata (see docs/RUN_LOG.md).
