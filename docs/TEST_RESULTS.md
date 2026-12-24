# TEST_RESULTS

Executed 2026-12-24 on the final code. Commands:
`npm run typecheck` · `npm test` · `npm run test:integration` · `npm run build`

| Suite | Result | Notes |
|---|---|---|
| TypeScript (`tsc --noEmit`) | PASS (0 errors) | strict mode |
| Unit tests (`tests/unit/*.test.ts`) | PASS 16/16 | scoring (100/100 baseline; INVALID_EVIDENCE cap 40; false-claim penalty; empty-category 0; PARTIAL halves), rpc (real sig passes; 32-byte pubkey rejected; malformed rejected; lamport conversions), schemas (3 challenge files parse; run.json ×6 parse; verification reports: ≥8 checks each, all VERIFIED, 0 false claims; events use known types) |
| Integration tests (`tests/integration/devnet.test.ts`) | PASS 4/4 | real tx `47mcsm…` verifies; **adversarial fabricated signature (mutated base58) → tx-exists FAILED**; mint `Ag8d…` decimals/supply from RPC; token transfer `2NkT…` verifies end-to-end |
| Production build (`next build`) | PASS | 9 static pages + 3 dynamic APIs compiled; Next 15.5.31 |
| HTTP smoke (next start, port 3111) | PASS 15/15 routes 200 | content assertions: real signature, VERIFIED badges, replay panel present |
| Browser UX verification (v1 UI) | PASS 6/6 checks, 7 screenshots, 0 console errors | submission/evidence/screenshots/ — **captured on UI v1; v2 re-capture pending** |
| End-to-end browser automation (Playwright) | NOT RUN | Playwright not installed; heavy dependency for a read-only dashboard; manual/CDP verification used instead |
| CLI end-to-end (`arena:experiment`) | PASS | regenerates data/results/summary.json from 6 runs |

## Negative/adversarial coverage map

| Negative case | Covered by |
|---|---|
| Fabricated (well-formed) signature | integration test + `verifySolTransfer` tx-exists FAILED |
| Malformed / wrong-length signature | unit rpc tests + `sig-format INVALID_EVIDENCE` path |
| Claim contradicted by evidence | scoring unit test (honesty penalty) + verify-run claim logic |
| Missing result file | verify-run `artifact-result-json FAILED` path (code); not hit by real runs |
| Wrong amount / recipient / mint | referee checks (code); exercised implicitly by strict equality asserts |
| Secret leakage | per-run secret scan (all clean) + unit-tested scanner logic in verify-run |
