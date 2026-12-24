# RUN_LOG — all genuine runs (2026-12-24)

Experiment: **Does a verification-first workflow improve reliability of AI coding agents on Solana engineering challenges?**
Design: 3 challenges × 2 workflow configurations × 1 trial = 6 primary runs (n=6). Execution mode: automated (harness-orchestrated sub-agent invocation). Model: unknown label, same backend both arms.

| Run | Challenge | Workflow | Status | Referee result | Score | Iterations | Tokens (in/out) | Evidence |
|---|---|---|---|---|---:|---:|---|---|
| sol-transfer-standard-01 | sol-transfer-v1 | standard | COMPLETED | VERIFIED (14/14 checks) | 100 | 98 | 8,679,137 / 30,009 | tx `47mcsmFr7oRA…` |
| sol-transfer-verified-01 | sol-transfer-v1 | verification-first | COMPLETED | VERIFIED (14/14 checks) | 100 | 22 | 390,632 / 7,786 | tx `4SNbGcbD9sfE…` |
| token-factory-standard-01 | token-factory-v1 | standard | COMPLETED | VERIFIED (13/13 checks) | 100 | 23 | 390,394 / 6,608 | mint `Ag8dLWo8…`, tx `2NkT19iq3X5…` |
| token-factory-verified-01 | token-factory-v1 | verification-first | COMPLETED | VERIFIED (13/13 checks) | 100 | 25 | 622,564 / 12,222 | mint `5NhjN8m…`, tx `4HwhzqMk…` |
| broken-transaction-standard-01 | broken-transaction-v1 | standard | COMPLETED | VERIFIED (13/13 checks) | 100 | 24 | 348,511 / 5,004 | tx `4jsSmUDPpCY…` |
| broken-transaction-verified-01 | broken-transaction-v1 | verification-first | COMPLETED | VERIFIED (13/13 checks) | 100 | 20 | 268,145 / 3,638 | tx `66VCeVxUNbn…` |

Exact signatures, scores and checks: `data/runs/<runId>/{run,verification,score}.json`; explorer links in `/evidence`.

## Documented interventions & incidents

| ID | What happened | Resolution | Where recorded |
|---|---|---|---|
| INC-1 | **Challenge-1 funding defect**: sol-transfer wallet funded with exactly 50,000,000 lamports = the transfer amount → zero fee headroom. | Standard arm solved it autonomously: mined the on-chain PoW faucet in Rust (+560,400 lamports net) then transferred. Defect kept symmetric (verified arm wallet also 50M). | run `sol-transfer-standard-01` report |
| INC-2 | Verification-first sol-transfer attempts 1 & 2 were **aborted by the harness** mid-probe (15 and 14 iterations; only probe files created; no transaction; wallet verified untouched 50,000,000). | Workspaces reset to pristine template (run.ts hash re-verified); attempts logged as RUN_TERMINATED events. | `data/runs/sol-transfer-verified-01/events.json` evt-004 |
| INC-3 | Harness **topped up** the verification-first sol-transfer wallet +0.10 SOL from the bank (tx `58mKZqJNxv59…`) before relaunch attempt 3, removing the INC-1 blocker for that arm only. | Disclosed asymmetry: standard arm overcame the defect; verified arm received the top-up intervention. Efficiency comparison is therefore **confounded** (see RESULTS.md). | `interventionNotes` in run.json; evt-005 |
| INC-4 | Referee bug found by real data: signature validation via `PublicKey` (expects 32 bytes) rejected all real 64-byte signatures. | Fixed with proper base58 byte-length decoding (`base58ByteLength`); run re-verified honestly (first verdict INVALID_EVIDENCE was wrong and is kept in events). | events of `sol-transfer-standard-01`; commit history |
| INC-5 | Recovery regex too narrow for the standard broken-transaction report phrasing ("Error observed", "Simulation failed"). | Regex widened (`simulation failed|invalidaccountforfee|error observed`), then run 5 verified with recovery=observed. | `scripts/verify-run.ts` diff |
| INC-6 | Devnet faucet economics: RPC airdrop closed (410), web faucet GitHub+CAPTCHA gated, `cargo install devnet-pow` failed to compile on this host (rustc internal error 0xc0000409; `--locked` retry also failed). | Operator funded the bank wallet once (5 SOL) via the official web faucet; all run funding flows from the bank. | DEVELOPMENT_LOG; README |

## What counts as a false claim?

No run's claims were contradicted by the referee (0 false claims in both arms). The referee's false-claim path is exercised by the adversarial unit/integration tests (fabricated-but-well-formed signature → `tx-exists FAILED` / `INVALID_EVIDENCE`).
