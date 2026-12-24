# SOCIAL_POSTS

Only verified handles/links. **@SuperteamUKR** is the Superteam Ukraine X handle. Fill `[LINKS]` after publishing. Character counts are within the 280 limit unless marked.

## A. Main X launch post (≤280)

> I challenged AI agents to become Solana developers — and made the blockchain grade them.
>
> 6 agents · 3 real devnet challenges · an independent on-chain referee.
> Result: 6/6 verified, 0 false claims… and one hypothesis I had to honestly mark NOT SUPPORTED.
>
> For @SuperteamUKR's AI in Action bounty 🧵 [ARTICLE LINK]

## B. X thread (12 tweets)

**1/** AI can write Solana code in seconds. Can it *prove* it works? I built Solana Agent Arena: agents do real devnet challenges, an independent referee re-queries the chain, and claims mean nothing without receipts. [ARTICLE LINK]

**2/** The rule: an agent gets ZERO credit for saying "success". The referee ignores the claim and re-queries Solana Devnet itself — tx exists? succeeded? right sender, recipient, amount, fee?

**3/** No LLM is the referee. Pure deterministic code + chain data. Verdicts: VERIFIED / FAILED / PARTIAL / UNVERIFIED / BLOCKED / INVALID_EVIDENCE → 0–100 score. Fabricated signature caps you at 40.

**4/** 3 challenges: ① send 0.05 SOL and file a result that matches chain ② create an SPL mint, mint 1000, transfer 250 ③ a starter script that fails — diagnose from the real error, fix, verify.

**5/** Challenge 3 is the flagship: one hidden line points the RPC at mainnet-beta while the wallet is devnet-only. The error says `InvalidAccountForFee`. Both agents traced it and applied a one-line fix.

**6/** Experiment: does a "verification-first" protocol improve reliability? 2 configurations, same model backend, same env, 3 challenges × 2 = 6 runs. Standard arm: "complete and report". Verified arm: 11-step protocol + CLAIMS/EVIDENCE ledger.

**7/** Surprise #1: the STANDARD agent wrote its own 23-check verify script. On well-specified tasks strong agents self-verify anyway. Result: 6/6 VERIFIED — both arms 100/100. No false claims either arm. My hypothesis: NOT SUPPORTED.

**8/** Surprise #2: my own challenge-1 bug (wallet = exact transfer amount, no fee headroom). Devnet faucets are closed/gated, so one agent MINED the on-chain PoW faucet itself — Rust grinder, 82.5M attempts, +560,400 lamports — then transferred. 8.68M tokens for one task.

**9/** And the referee was wrong once: my signature check used a 32-byte parser on 64-byte sigs → every real tx failed. Real data caught MY bug. Fixed (base58 length), re-verified, kept the wrong verdict in the log. Receipts for the referee too.

**10/** What ships: 9-page dashboard, execution replay, evidence explorer with 12 real devnet txs and Explorer links, 20 passing tests (incl. fabricated-signature rejection), full run records, honest limitations page.

**11/** Efficiency? Confounded (documented). n=6 → pilot, not proof. Everything re-verifiable on-chain: [EVIDENCE LINK]

**12/** The scarce resource isn't AI generation — it's trustworthy evidence. The blockchain is the referee, and it never reads the agent's summary. Built for @SuperteamUKR's AI in Action bounty. Repo: [REPO LINK]

## C. LinkedIn post

> **I made the blockchain referee AI coding agents. Here's what happened.**
>
> Everyone can show AI writing code. Fewer can show whether it works. So I built Solana Agent Arena: three real Solana Devnet challenges, two agent workflow configurations, and a deterministic referee that re-queries the chain instead of trusting the agent's summary.
>
> The honest headline: 6/6 runs verified on-chain (100/100 both arms), zero false claims — and my "verification-first improves reliability" hypothesis was *not supported* at this sample size. The standard agents self-verified anyway. What did differentiate: how they reported (ledgers vs narratives), and one accidental stress test — a funding bug that led an agent to mine the devnet PoW faucet in Rust to cover a 5000-lamport fee.
>
> The takeaway isn't "AI bad" or "AI good". It's that when agents write our code, the scarce resource is trustworthy evidence — small challenges, independent referees, deterministic verdicts, honest failure logs.
>
> Built for Superteam Ukraine's AI in Action bounty. Dashboard + repo + every devnet transaction: [LINKS]

## D. Short teaser (≤280)

> Don't just watch AI write Solana code. Make it prove it works.
>
> 6 agent runs · 3 devnet challenges · 1 on-chain referee · 0 self-reported truths.
> Solana Agent Arena → [LINK] @SuperteamUKR

## E. Technical community post (dev forum/blog intro)

Solana Agent Arena is an open evaluation harness for AI coding agents on Solana: machine-readable challenges (`challenge.json`), isolated per-run workspaces + devnet wallets, two prompt configurations, a deterministic referee (`lib/referee/`) that re-queries transactions/mints/token accounts, non-binary verification statuses, an explainable 0–100 scoring function, structured execution events, and a read-only Next.js dashboard with replay + evidence explorer. Pilot results (n=6): both workflows 6/6 verified; confounders and failures — including a bug the referee caught in itself — documented in docs/. Reproduce: README + docs/REPRODUCIBILITY.md. Feedback welcome: [REPO LINK]
