# ENVIRONMENT — inspected 2026-12-24 18:59–19:00 +03:00

## Host capabilities (actual output)

| Capability | Status | Details |
|---|---|---|
| OS / shell | Windows, PowerShell | Working dir: `C:\Users\HP\Documents\ai in action\solana-agent-arena` |
| Node.js | AVAILABLE | v24.20.0 |
| npm / npx | AVAILABLE | npm 11.19.0 |
| Git | AVAILABLE | 2.55.0.windows.5 (repo initialized, branch `main`) |
| Python | AVAILABLE | via WindowsApps alias |
| Docker | NOT FOUND | → no container sandbox; workspace isolation only (disclosed) |
| GitHub CLI (`gh`) | NOT FOUND | → repo push/deploy is a human step |
| Vercel CLI | NOT FOUND | → deployment is a human step; production build still verified locally |
| Solana CLI | NOT FOUND | → all chain ops through @solana/web3.js + @solana/spl-token in Node |
| Internet | REACHABLE | npm registry HEAD 200; faucet.solana.com 200 |
| Solana Devnet RPC | REACHABLE | `getVersion` → solana-core 4.5.0, feature-set 1114245175 |
| Free disk | 213.6 GB | — |

## Available AI coding agent (the experimental subject)

| Property | Finding |
|---|---|
| Agent runtime | Cline (this main session = orchestrator + harness operator) |
| Independent agent invocations | **AVAILABLE via sub-agent spawning** (`spawn_agent` tool) |
| Sub-agent capability probe (actual) | Created a file, ran `node --version` → v24.20.0; tools: file read/write, terminal (PowerShell), codebase search, web fetch |
| Model identity | Not exposed by the harness — recorded as `modelName: unknown (same backend for both configurations)`; identical backend assumed for both arms; this is a control, not a claim |
| Token usage | Observable per sub-agent invocation (inputTokens/outputTokens returned) → captured as efficiency metric |
| Generation parameters | Not exposed / not controllable → disclosed limitation |
| Workspace isolation | Fresh directory per run + separate wallet; **NO OS-level sandbox** (no Docker) → disclosed limitation |
| Permission control | Sub-agents inherit full local tool access → runs are short, scoped prompts; risk accepted and documented |

## Chosen execution mode: `automated` (harness-orchestrated sub-agent invocation)

- The harness operator (main session) prepares each run workspace from an immutable challenge template,
  funds a fresh devnet wallet, then invokes one fresh sub-agent with (a) the challenge prompt and
  (b) exactly one workflow configuration file (standard OR verification-first).
- Observable run events = recorded from: files the agent produced, commands its final report claims it ran
  (cross-checked against artifacts where possible), referee verification, token usage metadata, timestamps.
- We do NOT have a full terminal transcript of sub-agent internals — events describe observable actions
  (files, artifacts, transactions, claims, verification), not private reasoning. This is stated on the
  methodology page and in docs/RUN_LOG.md.
- Manual interventions by the operator are recorded per run (expected: none inside agent work; operator
  only prepares workspaces, funds wallets, invokes agents and runs the referee).

## Security limitations (disclosed)

- No container isolation; the sub-agent shares the user's filesystem rights. Challenges are small, local and
  devnet-only; prompts scope the agent to the run workspace.
- Devnet wallets are ephemeral test wallets (0.05–0.2 SOL each). Secrets live in `secrets/` (gitignored) and
  per-run `workspaces/<run>/wallet.json` (gitignored). No mainnet keys exist anywhere in this project.
