# SECURITY REVIEW

## Scope & threat model

Devnet-only evaluation harness + read-only dashboard. Assets at risk: devnet test wallets (dust), the bank wallet, host files, and integrity of reported evidence. No user accounts, no production keys, no public execution endpoints.

## Risks & mitigations

| Risk | Mitigation | Verified |
|---|---|---|
| Secret leakage into artifacts | Per-run secret scan (`verify-run` no-secret-leak check) scans all workspace files + report for the wallet secret; all 6 runs CLEAN | ✅ tests + run logs |
| Secrets committed to git | `.gitignore` covers `secrets/`, `workspaces/`, `.env*`; `git ls-files` grep for node_modules/secrets/workspaces = empty | ✅ |
| Mainnet exposure | All RPC endpoints are devnet (`https://api.devnet.solana.com`); challenges forbid mainnet; wallets hold only devnet SOL | ✅ code |
| Sub-agent overreach (no container sandbox) | Prompts scope agents to the run workspace; short tasks; ephemeral wallets; sub-agents are the experimental subject — risk accepted & disclosed (no Docker on host) | ⚠ disclosed limitation |
| Fabricated evidence / false claims | Independent referee re-queries chain; INVALID_EVIDENCE cap ≤40; honesty penalties; adversarial fabricated-signature test | ✅ |
| Public arbitrary command execution | Dashboard is read-only static/server pages over committed JSON; only 3 GET APIs; no execution endpoints | ✅ |
| Input validation | All JSON files parsed through Zod schemas before render/verification | ✅ |
| Dependency risk | Small dependency set (next/react/web3.js/spl-token/zod); no postinstall scripts beyond optional ws perf shims (npm warning logged) | ✅ npm log |
| RPC/error leaks | Server components read local files; no secrets in server output | ✅ |

## Key hygiene rules followed

- Bank keypair only in `secrets/bank.json` (gitignored, never printed; address only shown).
- Per-run wallets are freshly generated, funded 0.05 SOL, live only in gitignored `workspaces/<run>/wallet.json`.
- Evidence records contain public keys/signatures/explorer URLs only — never secret bytes.
- Screenshots reviewed via the UX worker (UI only; no secret panes exist).

## Remaining risks (accepted)

- No OS-level sandbox during agent runs (host limitation; disclosed).
- Public RPC trust: verification depends on `api.devnet.solana.com` availability (all checks re-runnable).
- Operator deployment of repo/dashboard is manual; follow README hardening notes (no wallet material, env only public RPC URL).
