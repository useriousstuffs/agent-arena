# BOUNTY_ALIGNMENT — Solana Agent Arena vs "AI in Action" listing

Mapping of the project to the listing's verified requirements and judging criteria (verified 2026-12-24).

## 1. Mandatory requirements

| Requirement (verbatim from listing) | What the project delivers | Evidence that demonstrates it | Missing / risk | Alignment |
|---|---|---|---|---|
| "Language: English" | Article, docs, UI in English | submission/ARTICLE.md | none | STRONG |
| "Practicality: real-world applications, actionable advice, things others can replicate" | A real working evaluation platform + reproducible experiment + open methodology | repo, methodology page, reproduction docs, prompt files | third-party rerun needs Devnet + sub-agent tooling | STRONG |
| "Originality: Share your own experiences, experiments, workflows… not generic AI-generated content" | A genuinely executed experiment: 3 challenges, 2 agent workflows, real Devnet transactions, independent referee, honest failures | run records, tx signatures, referee reports, RUN_LOG | tiny sample size must be stated honestly | STRONG |
| "Tools: Include links to relevant tools, resources, platforms" | Article links repo, Solana Explorer tx links, docs, tools used | article footer + evidence index | repo/deployment URLs depend on human publishing | STRONG (pending links) |
| "Examples: Screenshots, videos, prompts, workflow diagrams, demonstrations are highly encouraged" | Diagrams (Mermaid), prompt files (standard + verification-first), replay screenshots (if capture works), real tx links | submission/evidence/, diagrams in README | screenshots depend on browser capture capability | MODERATE → STRONG |
| "Tag Superteam Ukraine in your publication" | @SuperteamUKR in article + promo post | submission/SOCIAL_POSTS.md | must survive publishing | STRONG (prepared) |
| Eligibility: Ukraine-only regional listing | — | — | **cannot be verified by agent — HUMAN GATE** | BLOCKED until confirmed |
| Format open | X Article + promo post + repo (proven format for this sponsor) | ARTICLE.md | — | STRONG |

## 2. Judging criteria

| Criterion | What the project delivers | Evidence | Why relevant | Missing | Alignment |
|---|---|---|---|---|---|
| Practical Value | Working arena app + referee + challenge framework + reproducible experiment | app pages, referee code, docs | Readers can reuse the evaluation harness for their own agent tasks | deployment URL (pending) | STRONG |
| Originality | "Blockchain as referee": AI agents graded by on-chain evidence, not prose | real tx verification, false-claim detection | almost no "AI workflow" content ships deterministic on-chain refereeing | — | STRONG |
| Actionability | Prompt files, challenge JSON schema, scripts, reproduction guide | agents/*.md, challenges/*.json, docs/REPRODUCIBILITY.md | someone can rerun on Devnet | requires coding-agent tooling + faucet | STRONG |
| Depth | Methodology, scoring rules, referee implementation, results analysis with limitations | docs/EXPERIMENT_DESIGN.md, SCORING_METHODOLOGY.md, RESULTS.md | explains the "why" behind every number | — | STRONG |
| Presentation | Dashboard (9 pages), replay UI, charts from real data, article with evidence | app/, ARTICLE.md | judges can see the experiment, not just read claims | screenshots if capture fails | MODERATE → STRONG |
| Creativity | An arena where the chain certifies the agent; false-success adversarial test | referee reports, claim cards | memorable, demo-friendly | — | STRONG |

## 3. What remains missing (honest)

- Human eligibility confirmation (Ukraine) — hard gate.
- Public repo + live deployment URLs — need operator action (no gh/vercel CLI here; push + deploy by operator).
- Screenshots — will be captured if the environment supports browser capture; otherwise listed as manual step.
- Sample size: 6 primary runs (3 challenges × 2 configs) + adversarial fixture; not statistically generalizable — stated in article and results.

**Overall alignment: STRONG** on content and criteria; **conditional** on the human eligibility gate and publishing steps.
