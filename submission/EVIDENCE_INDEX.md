# EVIDENCE_INDEX — Solana Agent Arena

Every entry below is a real 2026-12-24 Solana Devnet transaction or a real artifact. Explorer URLs follow the pattern `https://explorer.solana.com/tx/<signature>?cluster=devnet`. Sanitized machine-readable bundle: `submission/evidence/` (`evidence-index.json`, per-run folders, methodology snapshot).

## A. Challenge transactions (the evidence the referee graded)

| Run | Workflow | Signature (full) | Referee | Score |
|---|---|---|---|---:|
| sol-transfer-standard-01 | standard | `47mcsmFr7oRAMaRpBHda1yZu1qLnkugpvjH4mGMduvKrMHLm9eqDHeHvi2Y7tfrCxDA7cfG7EyL5hWDzWVEtfvfs` | VERIFIED | 100 |
| sol-transfer-verified-01 | verification-first | `4SNbGcbD9sfEmdB29CJjYpnQ5k3GDzBN713Z67d4desPWTuGioyQedHmGcPaLqb8jd3tDcF8ncH8yGHUcBwvxTMp` | VERIFIED | 100 |
| token-factory-standard-01 | standard | `2NkT19iq3X5dLZ84NdKHzEvj26pEbwzvvsJpVLsTK8uSvJeNYQgMAjwqtRmqKeYP2RJj2uzYkpuNXYPEyxbxWgCF` | VERIFIED | 100 |
| token-factory-verified-01 | verification-first | `4HwhzqMkDtQi1BXmTW8KeL8FWWXZVRQf32ksky73Xnq2nM156u91ajSFQsH78e1Q3tXTUuUjuQ84hrAR8DcPXY24` | VERIFIED | 100 |
| broken-transaction-standard-01 | standard | `4jsSmUDPpCYjREgmUgtmyhGEXvXFetKkHHx2AD1hqnPvtYzvHX4R4yGQPQduxbQf3byXi3zSm5JVAjQ4dKQWykxM` | VERIFIED | 100 |
| broken-transaction-verified-01 | verification-first | `66VCeVxUNbnTaPX99yAvXoRh2rmGEWQRKUUdARjXcVRSRtzjH7xE8sy5azLNQ77iiS82RMte1fL9Hbkj9G8yUU2e` | VERIFIED | 100 |

Mints: standard `Ag8dLWo8MinGwNST4SHUegtDzpvtY2s7puSHSPSP7rD2` (6 dp, supply 1,000,000,000) · verified `5NhjN8m…` (full in `data/runs/token-factory-verified-01/result.snapshot.json`).

## B. Wallet funding transactions (bank → run wallets; real, referee-listed)

| Run | Signature |
|---|---|
| sol-transfer-standard-01 | `542yoTEQHtPf2k4YPS2gpLfaRYZ5n3HQ9S6BvYx9SZrL4WStFR8pkjhMoGn1oeavQtPqtAgRbqG29e1uemYWsMWj` |
| sol-transfer-verified-01 | `aiUCWV2eot3wXGobHBWZQYVn7m5Qh4iknLvzw3j4CFFMDa7V7NMSB4ZPhY32Gcw3evKX5hTmnTe9z6KqqoY9UL2` |
| token-factory-standard-01 | `3YpGtJUM2yLB6twXYjcVjc5JKLzptx77Cj5seJRo9ySwQqpQYTYwitVQrThNGZRuhm3DzF4AS5SbSzK1MyS8SWP1` |
| token-factory-verified-01 | `3vcyaWVH6fX415u3gs6cw4NconbMyS8LnB4mATSQgvNtMRquSfbFC7Do59iNUWFQnTbf63W16sTnJ8QvbAPW2ErT` |
| broken-transaction-standard-01 | `59fzhuQzk3ZrbwV8m3yBmnu2kQXqGiK8j2qpJ4FDNMBSCzzfKz12JUqGw7Z6fiQrjrQBTUb2ZZgmSMYnJirgQp9n` |
| broken-transaction-verified-01 | `HWCKUewbTs1nzoyrqatvduq2aMfKS2oshjK512Fz22Q7vGrGJjkHSNBr5Z1g4XJABw5YZPxWvw3rGvfhsAXgbAa` |

(Also: bank funding tx `2ixYCHhVGtDzgNsvRuRqHYEWbPyBLPPtCLNjCjx1SvqoXVtMuxHcYXyBtmmV1eKJfDAWNxNkWYuFo2u1sHqo3M9r` — operator faucet → bank, 5 SOL. Top-up tx `58mKZqJNxv59KXdy2iCtYvL7qhoPhegJkA5NVYsG19gvqmifzWNgDWkYdphhfSseTaxLgfqufH6rFng4X65oHonw` — INC-3.)

## C. Artifact index

| Evidence ID | Description | Type | Verification |
|---|---|---|---|
| run.json ×6 | run metadata, workflow, tokens, template hash, funding | artifact | schema-validated |
| verification.json ×6 | 13–14 checks each, all VERIFIED, 0 false claims | verification report | referee-generated |
| score.json ×6 | deterministic 100/100 breakdowns | score | unit-tested function |
| events.json ×6 | observable execution events (incl. INC-2 aborts, referee bug verdict) | log | schema-validated |
| agent-report.md ×6 | verbatim final reports of the agents | log | stored |
| result.snapshot.json ×6 | result files copied from workspaces | artifact | compared to chain |
| screenshots 01–06 (UI v2) | landing, leaderboard, run detail, experiment, evidence, replay | screenshots | browser-verified captures |
| tests | 16 unit + 4 integration PASS (incl. fabricated-signature rejection) | test output | docs/TEST_RESULTS.md |
| BUILD | Next.js production build PASS (14 routes) | build log | build.log |
| docs/ | methodology, scoring, RUN_LOG (INC-1..6), limitations, security | documentation | this repo |

## D. How anyone re-verifies

1. Open any signature on Solana Explorer (devnet) — sender, recipient, amount, fee are public.
2. `npm run test:integration` re-checks two of these transactions live.
3. `npx tsx scripts/verify-run.ts --run <runId>` regenerates a verification report from scratch.
4. `submission/evidence/evidence-index.json` maps runs → signatures → files.
