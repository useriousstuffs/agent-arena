# VIDEO_SCRIPT (90–150s) — NOT RECORDED (script + capture plan only)

Format: screen recording of the real dashboard + real evidence. Voiceover or captions.

| Time | Voiceover | On-screen action | Visual evidence |
|---|---|---|---|
| 0:00–0:12 | "Can an AI agent actually become a Solana developer? I built an arena to find out — and made the blockchain the referee." | Landing page hero + proof terminal | Real `01-landing.png` view (live app) |
| 0:12–0:30 | "The rule: an agent gets no credit for saying it succeeded. A deterministic referee re-queries Devnet: does the tx exist, did it succeed, right sender, recipient, amount, fee?" | Scroll landing: steps + bento stats | Live landing |
| 0:30–0:50 | "Three real challenges: a verified SOL transfer, an SPL token factory, and a broken transaction where one hidden line points the RPC at mainnet-beta." | Challenges page → broken-transaction detail | App + `challenges/broken-transaction/README.md` |
| 0:50–1:10 | "Two agent configurations ran all three: standard, and verification-first with an explicit protocol. Six fresh agents, six funded devnet wallets, zero human grading." | Experiment page: design table, per-challenge ties | Live experiment page |
| 1:10–1:35 | "Result: six of six verified on-chain, 100/100 both arms — my hypothesis was not supported. The standard agent wrote its own checks. And the referee even caught a bug in itself." | Leaderboard podium → run detail (score ring, checks table) | Live app |
| 1:35–1:50 | "One agent mined the devnet proof-of-work faucet in Rust to cover a 5000-lamport fee after a bug in my challenge setup. That story is in the article — with the confound it creates." | Broken-transaction run report block + events | Run detail |
| 1:50–2:10 | "Every transaction is real and verifiable: twelve devnet txs on the evidence explorer. Dashboard, referee, tests, run logs — all open source." | Evidence explorer, click an Explorer link | Explorer page |
| 2:10–2:20 | "Don't just watch AI write Solana code. Make it prove that it works. Built for the Superteam Ukraine AI in Action bounty — @SuperteamUKR." | End card with links | — |

## Capture plan

1. Run `npm run build && npm start` locally; open at 1440×900.
2. Record landing → challenges → broken detail → experiment → leaderboard (brief) → run detail (checks + replay clicks) → evidence (open one Explorer tab for 2s).
3. Use existing PNGs in `submission/evidence/screenshots/` as B-roll.
4. Captions: auto, then fix `50,000,000`, `InvalidAccountForFee`, `@SuperteamUKR`.
5. Post with the @SuperteamUKR tag. Do not present the "Recorded execution replay" as live execution — it is recorded events (say so if showing it).
