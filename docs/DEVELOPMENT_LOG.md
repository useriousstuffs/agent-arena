# DEVELOPMENT_LOG — Solana Agent Arena (2026-12-24)

Real engineering events. Times local (+03:00), approximate unless exact.

| ID | Phase | Action | Result | Evidence |
|---|---|---|---|---|
| D-01 | Research | Re-verified Superteam listing (fresh fetch + embedded JSON + submissions API) | OPEN, deadline 2026-12-31T21:59:59Z, region Ukraine, HUMAN_ONLY, 3 submissions | docs/BOUNTY_RESEARCH.md |
| D-02 | Env | Probed host: node 24.20, npm 11.19, git 2.55, cargo 1.98, no docker/gh/vercel/solana-cli; devnet RPC reachable | Stack decisions: web3.js + tsx scripts; no container sandbox | docs/ENVIRONMENT.md |
| D-03 | Agent probe | Spawned capability-probe sub-agent | Has file+terminal+webfetch tools; returns token usage → automated execution mode viable | probe-output.txt; ENVIRONMENT.md |
| D-04 | Scaffold | package.json, tsconfig, next.config, gitignore, git init; npm install (next 15.5.31, react 19.3.1, web3.js 1.99.0, spl-token 0.4.15, zod 3.25.76) | Clean install | npm-install.log (local) |
| D-05 | Chain funding F-05 | `requestAirdrop` on devnet RPC | HTTP 410 "RPC faucet is closed" | bootstrap.log |
| D-06 | Chain funding F-06 | Tried web faucet API/CLI paths; `cargo install devnet-pow` (twice: default + `--locked`) | Web faucet = GitHub+CAPTCHA gate (agents blocked); cargo build failed twice (rustc 0xc0000409 in zerocopy; locked build also failed) | cargo-pow*.log |
| D-07 | Chain funding | Operator funded bank wallet manually via official faucet: 5 SOL to `GttZm…hJy` (tx `2ixYCHhV…`) | Bank usable: 4.9 SOL after 2×0.05 funding | run funding txs in evidence |
| D-08 | Framework | Zod schemas, scoring function, referee verifiers, workspace prep script | First tsc errors fixed (evidenceRefs optional; junction skip) | commits |
| D-09 | Incidents | INC-1 fee-headroom defect discovered when standard agent solved it via Rust PoW mining (+560,400 lamports); INC-2 two harness-aborted verified attempts (workspace reset, wallet untouched); INC-3 documented +0.10 SOL top-up for relaunch | 6/6 runs completed; interventions recorded | docs/RUN_LOG.md |
| D-10 | Referee bug | `isPlausibleSignature` used PublicKey (32B) → all real 64B sigs rejected | Replaced with base58 byte-length decoder; re-verified honestly (wrong verdict preserved in events) | lib/solana/rpc.ts; events |
| D-11 | Referee tuning | Recovery regex widened after run-5 phrasing | Recovery detected properly | verify-run.ts |
| D-12 | Experiment | 6 runs (3 challenges × 2 workflows) via fresh sub-agents; attach-report + verify-run each | 6/6 VERIFIED 100/100; 0 false claims | data/runs/* |
| D-13 | App v1 | 9 pages + 3 APIs + replay + CSS design system | tsc 0; build OK; 15/15 routes 200; ux-verified with 7 real screenshots | submission/evidence/screenshots/ |
| D-14 | Tests | 16 unit tests + 4 integration tests (incl. adversarial fabricated-sig rejection) | 20/20 pass | docs/TEST_RESULTS.md |
| D-15 | UI v2 | Full redesign ("Signal Room"): new design system (aurora bg, grid, glass panels, gradient identity, score rings, copy buttons, active nav, proof terminal, podium); all pages restyled | tsc 0; build OK; smoke 15/15 | app/globals.css; components/ |
| D-16 | Docs & submission | Research/strategy/workflow/QA docs; article, posts, video script, submission copy, evidence index; export script | See docs/ and submission/ | this repo |

## Notes

- Every failure here is kept: F-05/F-06 funding constraints, cargo compile crashes, the referee's own signature-validation bug, the challenge-1 funding defect, two aborted agent attempts. None were re-written as success.
- Git history: initial scaffold commit → experiment commit → (docs/UI commits follow).
