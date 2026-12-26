# ProofRing — one-page summary (draft for 10 Jan 2027 hand-in)
**Hook:** Break it before callers do.
**Problem:** AI phone agents pass polite demos, then break on real calls: they talk over
callers, mishear numbers, invent prices, skip identity checks, and never hand off.
Manual testing covers ~10 cases; the failures are found by customers.
**Solution:** ProofRing is a difficult-caller simulator for Callin.io agents. Six
adversarial caller personas run against the agent; a deterministic evaluator scores
17 safety checks (AI disclosure, turn recovery, no invented fact/price, digit-by-digit
readback, identity verification, handoff + summary); every failed call exports as a
repeatable regression test (JSON + replay command).
**Proof:** naive demo agent 3/17 (18%) vs ProofRing-guarded 17/17 (100%), reproducible
with `npm test` (7 tests green). Callin API health verified live.
**Callin.io use:** REST API (agents/conversations), official SDK for outbound test calls
to own/consenting numbers, MCP server for assistant-driven runs.
**Tracks:** 1 Testing & simulation (primary), 3 Safe actions, 4 Handoff.
**Declarations:** pre-event prototype declared (Rule 6); generative AI used and declared;
final build inside 8–10 Jan 2027.
**Author:** Agung Premana, Indonesia, solo. Repo + live demo + video in SUBMISSION-DRAFT.md.
