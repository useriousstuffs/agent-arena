# Agent final report — broken-transaction-verified-01

```text
CLAIMS:
- Unmodified starter failed before any change | EVIDENCE: `FAILED: Simulation failed... Logs: []`.
- Root cause: wrong cluster; wallet has no mainnet funds | EVIDENCE: `getBalance` returned mainnet `0`, Devnet `50000000`.
- Targeted fix only: RPC changed from `https://api.mainnet-beta.solana.com` to `https://api.devnet.solana.com` (line 22).
- Fixed script succeeded | EVIDENCE: `npx tsx transfer.ts` emitted signature `66VCeVxUNbnTaPX99yAvXoRh2rmGEWQRKUUdARjXcVRSRtzjH7xE8sy5azLNQ77iiS82RMte1fL9Hbkj9G8yUU2e`.
- On-chain effect independently verified | EVIDENCE: RPC `getTransaction` returned `meta.err: null`, `meta.fee: 5000`, account keys `[sender, recipient, SystemProgram]`, preBalances `[50000000,0,1]`, postBalances `[39995000,10000000,1]`; `getSignatureStatuses` returned `status: {"Ok":null}`, `confirmationStatus: "finalized"`.
- Transfer instruction is exactly 10000000 lamports | EVIDENCE: decoded instruction data `3Bxs4NN8M2Yn4TLb`: discriminator `2`, amount `10000000`.
- `result.json` matches RPC data (challengeId, network, status, signature, sender, recipient, amountLamports `10000000`, feeLamports `5000`, confirmationStatus `confirmed`, explorerUrl) | EVIDENCE: file contents compared against RPC response.
- No secret leakage | EVIDENCE: leak scan reported `base58=false raw_array=false` for all created files; `wallet.json` untouched.

ROOT CAUSE:
- Script was configured for mainnet-beta, where the Devnet-funded wallet has zero balance; simulation therefore failed.

FAILURES/BLOCKERS:
- None after the RPC fix.

UNVERIFIED:
- None.

FINAL STATUS: SUCCESS
```
