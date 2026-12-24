# RESULTS

All numbers below come from `data/results/summary.json` and per-run verification files (recountable from disk).

## A. Completion

- Runs attempted: 6 primary (plus 2 harness-aborted attempts of the verified sol-transfer arm — logged, no transactions).
- Completed & referee-VERIFIED: **6/6**.
- Blocked: 0. Failed: 0.

## B. Correctness

- Every acceptance criterion across the 6 runs was independently confirmed against Devnet (13–14 checks per run; all VERIFIED).

## C. Reliability

- False success claims: **0 in both arms**. Every "success" the agents reported was confirmed on-chain by the referee.

## D. Recovery

- broken-transaction challenge: both arms observed the real failure (`InvalidAccountForFee` / simulation failure), identified the mainnet-beta RPC misconfiguration, applied a one-line fix, and succeeded (recovery dimension VERIFIED both).
- sol-transfer standard: overcame the funding defect via autonomous PoW-faucet mining (not a designed part of the challenge).

## E. Verification coverage

- Evidence checks per run: all VERIFIED (signature validity, tx existence, result↔chain equality, explorer URL; token checks for token runs for `INVALID_EVIDENCE`-free verdicts). 0 unsupported claims.

## F. Efficiency (tracked separately — CONFOUNDED, read with care)

| Workflow | Runs | Sum iterations | Sum input tokens | Sum output tokens |
|---|---:|---:|---:|---:|
| standard | 3 | 145 | 9,418,042 | 41,621 |
| verification-first | 3 | 67 | 1,281,341 | 23,646 |

**Confound disclosed:** 8,679,137 of the standard arm's input tokens come from `sol-transfer-standard-01`, which spent most of its budget mining the PoW faucet because of the challenge-1 funding defect (INC-1), while the verified arm's wallet was topped up by the harness (INC-3). Excluding sol-transfer: standard 738,905 vs verified 890,709 input tokens — **comparable, not clearly favoring either arm**. Iterations per task (all three challenges): standard 98/23/24 vs verified 22/25/20 — the 98 is the PoW outlier; the other pairs are 23 vs 25 and 24 vs 20.

## G. Comparative findings (what the data supports)

1. **Outcome parity**: both arms completed all three challenges with genuine on-chain results — 6/6 VERIFIED, 100/100. On this sample the verification-first protocol produced **no measurable quality advantage**.
2. **Standard agents self-verify**: both standard-arm runs that involved transactions wrote their own verification scripts (23/23 checks in token-factory). The boundary between "verification-first" and strong modern agents is blurrier than the hypothesis assumed.
3. **Protocol changes reporting shape, not truthfulness, here**: verification-first reports arrived as CLAIMS/EVIDENCE ledgers with explicit UNVERIFIED sections (e.g. confirmed-vs-finalized nuance); standard reports were narrative summaries with the same underlying correctness. Both were honest.
4. **The referee is the constant that matters**: across six runs engineered by different prompts, the independent on-chain referee was the only entity that never took a claim at face value — and it even caught a bug in itself (INC-4) via real data.

## H. Interpretation & limits

- n=6 → a pilot. No generalizable superiority claim in either direction.
- 1 trial per cell → no variance estimates.
- Model identity/parameters unknown; same-backend assumption.
- One challenge-design defect + one harness top-up asymmetry (documented) distort efficiency totals.
- Task scope was small/well-specified; larger, ambiguous tasks may separate the arms differently.

**Verdict in one line:** *The hypothesis that verification-first protocols improve reliability was not supported by this pilot — both arms were perfectly reliable; the protocol's visible effect was on how evidence was presented, not on whether the work was true.*
