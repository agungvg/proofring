# Callin.io Hackathon Ed.1 — rules verified 2026-12-26
Source: https://callin.io/hackathon (official page, read in full) + https://callin.io/developers

- Online, 48 hours, 8–10 Jan 2027. Kick-off Fri 8 Jan 18:00 Rome (CET); submission Sun 10 Jan 18:00 Rome; demos 18:30; awards 20:00.
- Registration free, closes Thu 7 Jan 2027 23:59 Rome. Age 18+, solo or team ≤4, one team per person.
- Prizes: 1st $1,000 cash + credits + gadgets + interview chance (not a job offer); 2nd $1,000 credits; 3rd $500 credits. Cash by bank transfer ≤30 days after winner verification; taxes on recipient.
- Theme: AI phone agents that hold up on real calls. Tracks: 1 Testing & simulation, 2 Natural conversation, 3 Safe actions, 4 Handoff to a person, 5 Open.
- Judging: reliability on real calls 30%, technical quality & use of Callin.io 25%, usefulness 20%, demo completeness 15%, originality 10%.
- Rule 5: project must make substantial use of Callin.io (API/agents/MCP/SDKs/platform).
- Rule 6: work is done within the 48 hours. Pre-existing libraries/models/code allowed IF DECLARED. Generative AI allowed, MUST BE DECLARED.
- Rule 7: test calls only to own numbers or consenting people. Agent always says it is an AI.
- Hand-in by Sun 18:00: repository, demo video ≤3 min, one-page summary, test number if possible. Instructions by email at kick-off.
- Platform: REST https://api.callin.io/api (/public/v1/...), health GET /public/health (verified live 2026-12-26: {"success":true,"data":{"scope":"public"}}), MCP https://claude-mcp.callin.io/mcp (OAuth), SDKs npm callin-sdk / pip callin, OpenAPI https://support.callin.io/openapi.json. New accounts: 60 free minutes (per developers page).
- Jury: Gianvito Pio (commissioner), Vincenzo Piccolo (CEO); others TBA before kick-off.

## Consequence for this repo
This is a PRE-EVENT PROTOTYPE (built 2026-12-26). It must be declared as pre-existing work,
and the competition build (live Callin test calls, real transcript scoring, demo number,
final ≤3-min video) must happen inside 8–10 Jan 2027. Registration/submission NOT done —
waiting for Agung's tap.
