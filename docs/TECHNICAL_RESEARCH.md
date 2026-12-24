# TECHNICAL RESEARCH — accessed 2026-12-24

## Solana (verified live on Devnet during this build)

| Source / probe | Finding | Consequence | Uncertainty |
|---|---|---|---|
| https://api.devnet.solana.com `getVersion` | solana-core 4.5.0, feature-set 1114245175 | Devnet RPC reachable; used for all chain ops | Public RPC rate limits apply (none hit during 6 runs + verification) |
| Devnet faucet `requestAirdrop` (JSON-RPC) | HTTP 410: "The RPC faucet is closed on this cluster. Request test SOL at https://faucet.solana.com" | CLI/RPC airdrop unusable programmatically | — |
| https://faucet.solana.com | "Proof of Work Faucet" + programmatic section: `cargo install devnet-pow` / local validator; web faucet requires GitHub sign-in and a Cloudflare captcha (API answers 400 "GitHub authentication is required") | Agents cannot use web faucet; an on-chain PoW faucet exists (program `PoWSNH2hEZogtCg1Zgm51FnkmJperzYDgPK4fvs8taL`, mined airdrop via `devnet-pow` crate) | PoW CLI build failed on this host (see DEVELOPMENT_LOG F-05/F-06); one standard-arm agent later mined it itself in Rust |
| devnet-pow crate source (crates.io 0.1.4) | Mining = ed25519 keypair whose base58 pubkey starts with N×'A'; claim ix `airdrop` to program with [payer, signer, receipt PDA, spec PDA, source PDA, system]; CLI requires ≥5000 lamports in payer else falls back to closed RPC airdrop | Seeded the bank wallet manually once (operator); documented in README | — |
| @solana/web3.js 1.99.0 | `Connection`, `Keypair`, `SystemProgram.transfer`, `VersionedTransaction`, `getParsedTransaction({maxSupportedTransactionVersion:0})` | All transfer verification uses parsed instructions | API surface stable |
| @solana/spl-token 0.4.15 | `createMint`, `getOrCreateAssociatedTokenAccount`, `mintTo`, `transfer` | Token Factory challenge | `transfer()` emits unchecked `transfer` ix; verifier accepts `transfer` and `transferChecked` |
| Explorer URL format | https://explorer.solana.com/tx/<sig>?cluster=devnet | Used for every evidence link | — |

## AI coding agent environment (verified)

| Probe | Finding | Consequence |
|---|---|---|
| Sub-agent invocation (`spawn_agent`) | Works: separate instance with file, terminal (PowerShell), web fetch tools; returns iterations + token usage (input/output) | Execution mode = automated harness-orchestrated sub-agent invocation |
| Model identity | Not exposed | Recorded as unknown; same backend assumed for both arms (control) |
| Sandboxing | None (Docker unavailable) | Workspace isolation only — disclosed limitation |

## Web stack (installed versions, from npm install)

| Package | Version | Notes |
|---|---|---|
| next | 15.5.31 | App Router; params are Promises in dynamic routes (awaited) |
| react / react-dom | 19.3.1 | Server Components for all pages; one client component (replay) + small client controls |
| zod | 3.25.76 | All external/file data validated |
| tsx | 4.23.16 | Runs TS scripts and `node:test` test files |
| typescript | 5.9.3 | strict mode |

**Styling decision:** custom CSS design system (`app/globals.css`) instead of Tailwind/shadcn — deterministic builds, zero extra toolchain risk, full control of the arena's visual identity. Recharts was deliberately not used: the dashboard's charts are CSS bars over real JSON data (smaller JS payload, screenshot-stable).
