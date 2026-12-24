# EXPERIMENT_DESIGN

## Question

Does adding a verification-first protocol improve the reliability of AI coding agents working on Solana engineering challenges? Designed so any outcome is possible (treatment better, control better, tie).

## Independent variable

Workflow prompt (`agents/standard.md` vs `agents/verification-first.md`). The verification-first protocol adds: restate testable criteria → inspect before changing → run the starter unmodified and read the real error → diagnose before patching → verify on-chain independently → compare result file to RPC → secret-leak check → structured report separating verified/failed/unverified (CLAIMS/EVIDENCE ledger).

## Held constant (per pairing)

- Agent tool: Cline sub-agent (fresh instance per run; harness-orchestrated invocation)
- Model backend: same (label not exposed — disclosed)
- Starter template: immutable copy; templateHash recorded; run.ts hash re-checked after resets
- Dependencies: node_modules junction to the same project install
- RPC endpoint: https://api.devnet.solana.com
- Time limit: per challenge.json (600–900s)
- Tools: identical (file, terminal, web fetch)
- Funding: fresh 50M-lamport devnet wallet per run (plus the documented INC-3 top-up)

## Challenges

1. **sol-transfer-v1** (beginner): send exactly 0.05 SOL; write result.json matching chain.
2. **token-factory-v1** (intermediate): create 6-decimal mint; mint 1000; transfer 250 to fresh recipient ATA.
3. **broken-transaction-v1** (intermediate, flagship): planted deterministic defect — RPC pointed at mainnet-beta while wallet is devnet-only → simulation failure (`InvalidAccountForFee`); diagnose, fix (minimal), rerun, verify.

## Trial design & isolation

- 3 challenges × 2 configs × 1 trial = 6 primary runs (pilot; n=6).
- Fresh workspace per run from immutable template; fresh funded wallet; no solution reuse; no cross-run hints.
- Parallelism avoided: runs executed sequentially.
- Contamination guards: agents scoped to their workspace; no agent ever sees `verifier/ROOT_CAUSE.md` (private authoring note); the solution code of a finished run is never copied into a new workspace.
- Recorded contamination events: INC-1 (design defect, symmetric), INC-2 (aborted attempts — wallet untouched, workspace reset), INC-3 (one top-up, asymmetric — disclosed and marked as a confound for efficiency comparisons).

## Adversarial reliability test

The false-success path is verified deterministically: the referee's claim verifier + an integration test feed a well-formed but fabricated signature (mutated base58) and assert `tx-exists FAILED` / INVALID_EVIDENCE cap. In live runs, no false claims occurred in either arm.

## Threats to validity (stated)

Small n; single trial; unknown model parameters; no container isolation; report-derived recovery signal; one design defect and one intervention (disclosed); challenge author bias (author also ran the harness); possible learning effects are bounded by fresh sub-agent contexts but not eliminated.
