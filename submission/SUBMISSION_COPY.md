# SUBMISSION_COPY — Superteam Earn form fields

**Bounty:** AI in Action: Share Your Workflows, Strategies & Setups (Superteam Ukraine) · deadline 2026-12-31 21:59:59 UTC · regional: Ukraine only.
**Primary deliverable:** `submission/ARTICLE.md` (English, ~1,700 words) + public repo + dashboard + evidence bundle.

## Link field (required)

`[PROMO TWEET URL — https://x.com/<verified-handle>/status/<id>]` linking to the article and tagging **@SuperteamUKR**.
(X link must come from a handle verified on your Earn profile; internal `x.com/i/...` links are rejected. Fallback: public Google Doc/Threads.)

## Other info (paste)

```text
Solana Agent Arena — an evaluation arena where AI coding agents must prove their Solana engineering work on-chain. "The blockchain is the referee."

What was built:
- 3 real Solana Devnet challenges (verified SOL transfer · SPL token factory · fix-the-broken-transaction with a planted deterministic defect)
- 2 agent workflow configurations (standard vs verification-first), same model backend/environment, 6 fresh runs (n=6)
- An independent deterministic referee that re-queries Devnet (tx existence, success, sender/recipient/amount/fee, mint decimals/supply, ATA balances) and rejects unsupported claims — no LLM as sole referee
- 9-page Next.js dashboard: challenges, experiment, leaderboard, per-run verification + recorded execution replay, evidence explorer with 12 real Devnet transactions + Explorer links, methodology, limitations
- 20 passing tests incl. adversarial fabricated-signature rejection; full run logs; sanitized evidence bundle

Honest results: 6/6 runs referee-VERIFIED (100/100 both arms), 0 false claims. The verification-first hypothesis was NOT supported at this size — standard agents self-verified anyway. Documented failures incl. a challenge-design fee-headroom defect (one agent mined the devnet PoW faucet in Rust to recover), 2 harness-aborted attempts, and a bug the referee caught in itself. Efficiency comparison is confounded and stated as such.

Repo: [REPO URL] · Dashboard: [DEPLOY URL] · Article: [ARTICLE URL] · Evidence: [EVIDENCE URL]
Tagged: @SuperteamUKR
```

## One-line pitch

> Don't just watch AI write Solana code — make it prove that it works. An arena where AI agents face real Devnet challenges and an independent on-chain referee grades every claim.

## Problem / Solution / How AI was used / Why Solana

- **Problem:** AI coding agents produce convincing Solana code that is rarely verified against reality; demos hide execution truth.
- **Solution:** challenge framework + isolated per-run harness + deterministic on-chain referee + explainable scoring + public evidence.
- **How AI was used:** the arena was built with an AI coding agent working in this repo; the *experiment subjects* were fresh AI sub-agent instances (documented prompts) executing the challenges autonomously.
- **Why Solana:** Devnet is the real runtime — real signatures, fees, account state — at zero asset risk; Explorer makes every claim independently checkable.

## Limitations (stated in the article and dashboard)

n=6 pilot; unknown model labels; no container sandbox; partially observable agent transcripts; one design defect + one intervention (disclosed); no public execution endpoints by design.

## Placeholders to fill before submitting

| Placeholder | Where |
|---|---|
| `[LINK — deployment]`, `[LINK — GitHub]`, `[LINK]`×2 | submission/ARTICLE.md "Try it yourself" |
| `[REPO URL]`, `[DEPLOY URL]`, `[ARTICLE URL]`, `[EVIDENCE URL]` | otherInfo above |
| `[ARTICLE LINK]`, `[REPO LINK]`, `[EVIDENCE LINK]`, `[LINKS]` | submission/SOCIAL_POSTS.md |
| `[PROMO TWEET URL]` | Earn Link field |
