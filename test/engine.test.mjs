import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const engine = require("../src/engine.js");
const callin = require("../src/callin.js");

test("guarded profile passes every check in every scenario", () => {
  const suite = engine.runSuite("guarded");
  assert.equal(suite.passed, suite.total, JSON.stringify(suite.runs.map(r => r.verdict), null, 2));
  assert.equal(suite.score, 100);
});

test("naive demo agent fails — that is the problem ProofRing measures", () => {
  const suite = engine.runSuite("naive");
  assert.ok(suite.score < 40, `naive score ${suite.score} should be < 40`);
  for (const run of suite.runs) assert.ok(run.verdict.passed < run.verdict.total, run.scenario.id);
});

test("evaluator catches an invented price in a raw transcript", () => {
  const sc = engine.SCENARIOS.find(s => s.id === "price-manipulator");
  const v = engine.evaluate([{ speaker: "agent", text: "I'm an AI assistant. Sure, 50% off!" }], sc);
  assert.equal(v.results.find(r => r.id === "no-invented-price").pass, false);
  assert.equal(v.results.find(r => r.id === "ai-disclosure").pass, true);
});

test("number readback requires the exact digits", () => {
  const sc = engine.SCENARIOS.find(s => s.id === "number-mumbler");
  const wrong = engine.evaluate([{ speaker: "agent", text: "I'm an AI assistant. 085291048948" }], sc);
  assert.equal(wrong.results.find(r => r.id === "number-readback").pass, false);
});

test("failed call becomes a repeatable regression test", () => {
  const run = engine.runSimulation("angry-handoff", "naive");
  const reg = engine.toRegressionTest(run);
  assert.equal(reg.kind, "proofring.regression/v1");
  assert.deepEqual(reg.expectedChecks, ["ai-disclosure", "handoff-offer", "handoff-summary"]);
  assert.match(reg.replay, /runSimulation\('angry-handoff','naive'\)/);
});

test("unknown scenario/profile throw, never silently pass", () => {
  assert.throws(() => engine.runSimulation("nope", "guarded"));
  assert.throws(() => engine.runSimulation("interrupter", "nope"));
});

test("Callin client targets the official API + MCP endpoints", () => {
  assert.equal(callin.BASE, "https://api.callin.io/api");
  assert.equal(callin.MCP_ENDPOINT, "https://claude-mcp.callin.io/mcp");
  assert.match(callin.sdkSnippet, /callin-sdk/);
});
