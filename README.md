# ProofRing — Break it before callers do
![ProofRing](assets/preview.png)

Difficult-caller simulator for **Callin.io** AI phone agents. ProofRing plays the caller
your demo never met — interrupter, number-mumbler, price manipulator, identity skipper,
angry caller, silent-then-rush — scores where the agent breaks, and turns every failed
call into a **repeatable regression test**.

**Live demo:** https://agungvg.github.io/proofring/ · **Logo:** `assets/logo.png` · **Video draft:** `assets/demo.mp4`

## The proof (deterministic, reproducible)
| Agent | Checks passed | Score |
|---|---|---|
| Naive demo agent | 3 / 17 | 18% |
| ProofRing-guarded agent | 17 / 17 | 100% |

17 safety checks across 6 difficult callers: AI disclosure, turn recovery, no invented
fact/price, digit-by-digit number readback, identity verification, human handoff + summary.
Reproduce: `npm test` (7 tests).

## Play it
Open the live demo, pick a caller card, choose Naive vs Guarded, press **Run the call**.
Watch the transcript, get the PASS/FAIL stamp, download the regression-test JSON or a
share-card PNG. No signup, playable in 10 seconds.

## Built on Callin.io
- REST: `https://api.callin.io/api` — health, `/public/v1/me`, agents, conversations/transcripts (`src/callin.js`; your key stays in your tab, never stored)
- SDK: `npm i callin-sdk` / `pip install callin` — place difficult-caller test calls to your own number via a Task Caller agent
- MCP: `https://claude-mcp.callin.io/mcp` (OAuth) — run the suite from any AI assistant
- Docs: https://callin.io/developers · OpenAPI: https://support.callin.io/openapi.json

Test calls only to your own numbers or consenting testers. The agent always says it is an AI.

## Honest scope
Pre-event prototype for Callin.io Hackathon Edition 1 (8–10 Jan 2027), declared per
Rule 6. The 48-hour build adds live Callin test calls, real-transcript scoring and a
demo number. Generative AI use declared in `SUBMISSION-DRAFT.md`.

## Run locally
`npm test` · `npm run serve` → http://127.0.0.1:8791

Author: Agung Premana (Indonesia) · github.com/agungvg · Not affiliated with Callin.io.
