# BOUNTY_RESEARCH — Superteam "AI in Action" (independently re-verified 2026-12-24 19:00 +03:00)

Re-verification note: this research was performed fresh at the start of the Solana Agent Arena build
(2026-12-24 18:59–19:00 +03:00) by fetching the live listing page, its embedded JSON and the public
submission-count API. No details were carried over from memory without re-checking.

| Requirement | Verified information | Source URL | Verification date | Confidence |
|---|---|---|---|---|
| Bounty name | AI in Action: Share Your Workflows, Strategies & Setups | superteam.fun/earn/listing/ai-in-action-share-your-workflows-strategies-and-setups | 2026-12-24 | VERIFIED |
| Official sponsor | Superteam Ukraine (sponsor entity: Kumeka Team; verified sponsor profile; site ua.superteam.fun) | listing JSON (`sponsor`) + ua.superteam.fun | 2026-12-24 | VERIFIED |
| Official bounty URL | https://superteam.fun/earn/listing/ai-in-action-share-your-workflows-strategies-and-setups | — | 2026-12-24 | VERIFIED |
| Current status | OPEN | listing embedded JSON (`"status":"OPEN"`) | 2026-12-24 | VERIFIED |
| Opening date | 2026-12-24T11:26:03.862Z (published) | listing JSON (`publishedAt`) | 2026-12-24 | VERIFIED |
| Submission deadline | 2026-12-31T21:59:59.999Z = 23:59:59 Kyiv (EET, UTC+2) | listing JSON (`deadline`) | 2026-12-24 | VERIFIED |
| Winner announcement | By 2027-01-07T21:59:59.999Z | listing JSON (`commitmentDate`) + page text | 2026-12-24 | VERIFIED |
| Time zone | Platform uses UTC; deadline = 23:59:59 Dec 31 Kyiv time | Computed | 2026-12-24 | VERIFIED |
| Eligibility | REGIONAL LISTING — "only open for people in Ukraine" | listing banner + JSON (`"region":"Ukraine"`) | 2026-12-24 | VERIFIED |
| Enforcement | Server-side check of Earn profile location (`userRegionEligibilty` → "Region not eligible"); profile must be complete; 1 submission credit consumed | github.com/SuperteamDAO/earn (validateSubmissionRequest.ts, submission/create.ts) | 2026-12-24 | VERIFIED |
| Team vs individual | Individual Earn profile submission; one submission per user per listing ("Submission already exists") | github.com/SuperteamDAO/earn (create.ts) | 2026-12-24 | VERIFIED |
| Required deliverables | An English publication about your own practical AI use; links to tools/resources; tag Superteam Ukraine in the publication | listing "Submission Requirements" | 2026-12-24 | VERIFIED |
| Accepted formats | Completely open: X Article, X thread, Google Doc, video, tutorial, presentation, "any other format that effectively communicates your ideas" | listing | 2026-12-24 | VERIFIED |
| Encouraged examples | Screenshots, videos, prompts, workflow diagrams, demonstrations | listing | 2026-12-24 | VERIFIED |
| Judging criteria | Practical Value, Originality, Actionability, Depth, Presentation, Creativity (weights not published) | listing | 2026-12-24 | VERIFIED |
| Prize structure | 750 USDG total; 3 equal prizes of 250 USDG | listing + JSON rewards {"1":250,"2":250,"3":250} | 2026-12-24 | VERIFIED |
| Required tags/mentions | "Tag Superteam Ukraine in your publication" → @SuperteamUKR on X | listing + ua.superteam.fun → x.com/SuperteamUKR | 2026-12-24 | VERIFIED |
| Required demonstration length | Not specified | listing | 2026-12-24 | NOT APPLICABLE |
| Open-source code expected? | Not required by listing; examples encouraged. For THIS project: open-source repo is our chosen strong practice | listing | 2026-12-24 | NOT VERIFIED as requirement |
| Deployment required? | Not required by listing | listing | 2026-12-24 | NOT APPLICABLE |
| AI-generated apps / agent workflows encouraged? | Scope expressly includes "AI for Project Building… automate workflows, code…" and "AI Tools & Setups… agents… workflows. Show how everything connects." | listing Scope Detail | 2026-12-24 | VERIFIED |
| Paid AI subscriptions | Not mentioned / no explicit restriction | listing | 2026-12-24 | NOT VERIFIED |
| Submission platform & procedure | superteam.fun Earn listing → "Submit Now" (logged in) → required `link` (valid URL); optional `tweet`, `otherInfo`; `eligibility` questions: none; 1 credit; `agentAccess: HUMAN_ONLY` (agents cannot submit) | listing + Earn repo code | 2026-12-24 | VERIFIED |
| Competitor context | 3 submissions at 19:00 +03:00 on publish day; entries not public until winners announced | public API /api/listings/07b4c3c6-.../submission-count | 2026-12-24 | VERIFIED |

## Eligibility warning (hard gate)

This is a **Ukraine-only regional listing**. The submitter's Earn profile location must be eligible and
they must truthfully be in Ukraine. This project does **not** and cannot verify the operator's location;
submission eligibility remains the operator's responsibility. If ineligible → do not submit.

## Honest statement about "bounty fit" for THIS project

The listing is a *content* bounty: the deliverable is the publication about how AI was used. The
Solana Agent Arena application + experiment is the *subject* of that publication — i.e., the strongest
possible "AI in Action" story: building a real product and running a real AI-agent experiment, with the
article telling the story with verifiable evidence.
