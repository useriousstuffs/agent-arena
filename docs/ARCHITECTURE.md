# ARCHITECTURE

```mermaid
flowchart LR
    subgraph Harness
      PREP["scripts/prepare-workspace.ts<br/>(template copy + funded wallet)"]
      AGENT["Agent (sub-agent)<br/>standard | verification-first"]
      ATTACH["scripts/attach-report.ts<br/>report + token usage"]
      VERIFY["scripts/verify-run.ts<br/>referee orchestrator"]
    end
    subgraph Data
      RUNS["data/runs/<runId>/<br/>run.json · events.json · verification.json · score.json"]
      SUMMARY["data/results/summary.json"]
    end
    subgraph Chain
      DEVNET["Solana Devnet RPC"]
      BANK["Bank wallet (secrets/, gitignored)"]
    end
    subgraph App
      PAGES["Next.js 15 app<br/>9 pages + 3 JSON APIs"]
      UI["components/* (server) + replay/copy/nav (client)"]
    end
    PREP -->|fresh wallet .05 SOL| DEVNET
    BANK --> PREP
    PREP --> AGENT
    AGENT -->|result.json + report| ATTACH
    ATTACH --> RUNS
    VERIFY -->|re-query tx/mint/ATA| DEVNET
    VERIFY --> RUNS
    RUNS --> SUMMARY
    RUNS --> PAGES
    SUMMARY --> PAGES
    PAGES --> UI
```

## Components

- **Challenge framework** (`challenges/*/challenge.json` + starter + README; optional `verifier/ROOT_CAUSE.md`): machine-readable specs validated by Zod.
- **Harness** (`scripts/`): `prepare-workspace` (immutable template copy, node_modules junction, fresh wallet + bank funding tx, template hash, initial events), `attach-report`, `verify-run` (the referee), `run-experiment` (aggregation), `export-evidence`, `topup-wallet`, `bootstrap-bank`.
- **Referee** (`lib/referee/solana-verifiers.ts` + `scripts/verify-run.ts`): independent RPC re-queries; system-transfer parsing; token transfer parsing (`transfer`/`transferChecked`); mint info; ATA info; result↔chain comparison; secret-leak scan; claim consistency; deterministic statuses and categories.
- **Scoring** (`lib/scoring/score.ts`): pure function over verification checks (35/20/20/15/10; INVALID_EVIDENCE caps at 40; failed claims cost honesty).
- **Schemas** (`lib/schemas/index.ts`): zod models for challenge, run, event, evidence, verification, claim, score.
- **Web app** (`app/`): 9 pages + `/api/runs`, `/api/challenges`, `/api/verification?run=`; data layer `lib/experiment/data.ts` reads committed JSON (read-only dashboard; no execution endpoints).
- **Security posture**: devnet-only keys in `secrets/` and `workspaces/` (both gitignored); evidence never includes wallet secrets; secret-leak check per run.

## Data flow of one run

1. `prepare-workspace` → `workspaces/<runId>/` + `data/runs/<runId>/run.json` + `events.json`.
2. Operator invokes a fresh sub-agent with exactly one workflow prompt + the challenge brief.
3. Agent works; writes `result.json`.
4. `attach-report` stores the final report + token usage.
5. `verify-run` re-queries Devnet → `verification.json`, `score.json`, events appended, `run.json` updated.
6. `run-experiment` → `summary.json`; app renders everything read-only.
