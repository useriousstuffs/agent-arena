# KNOWN_LIMITATIONS

Only limitations that actually apply to this implementation/run.

| Area | Limitation | Impact | Mitigation/Disclosure |
|---|---|---|---|
| Sample | n=6 (1 trial per cell) | No variance estimates, no generalization | Stated in RESULTS/experiment page; no superiority claims |
| Model | Identity/version/params not exposed by agent harness | Cannot confirm identical generation settings | Same-backend assumption stated; only prompt file differs |
| Sandbox | No Docker → no OS-level isolation | Agents run with local user rights | Scoped prompts; short runs; devnet-only ephemeral wallets; disclosed |
| Observability | Sub-agent internal tool transcript not fully captured | Events reflect artifacts/reports/claims, not private thoughts | Event schema is honest about observable actions; disclosed |
| Recovery | hadFailure derived from report text regex | Under/over-detection possible | Widened after INC-5; recovered side verified on-chain |
| Challenge 1 defect | Wallet funded = exact transfer amount (no fee headroom) | Standard arm spent 8.68M input tokens mining PoW faucet | Kept symmetric; documented as INC-1 |
| Intervention | +0.10 SOL top-up before verified sol-transfer attempt 3 | Efficiency comparison confounded | Documented (INC-3); confound called out in RESULTS and UI |
| Aborted attempts | 2 harness aborts (verified sol-transfer) | Wasted budget; no transactions | Logged as RUN_TERMINATED events; wallet untouched verified |
| Faucet economics | Devnet RPC airdrop closed; web faucet GitHub+CAPTCHA; PoW CLI build failed on host | Needed one operator manual funding action (5 SOL bank) | Documented; all subsequent funding automated via bank |
| Devnet only | No mainnet evaluation | Real-money risk/fees out of scope | By design; devnet is the real runtime with free funds |
| Token side effects | One token run executed twice → 2 mints on chain | Cosmetic chain litter | Disclosed in that run's report; result.json holds verified second run |
| UI screenshots | v1 screenshots replaced by v2 re-capture; if any capture fails, stale | Minor | See submission/evidence/screenshots and FINAL_CHECKLIST |
| Deployment | No public URL yet (no gh/vercel CLI on host) | Judges need repo + local run, or operator deploys | README has exact deploy steps; operator action listed |
