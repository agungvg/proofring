// Callin.io REST client — grounded in https://callin.io/developers + OpenAPI
// https://support.callin.io/openapi.json (verified 2026-12-26).
// The API key is supplied by the user at runtime and never stored by ProofRing.
(function (root) {
  "use strict";
  var BASE = "https://api.callin.io/api";

  function headers(apiKey) {
    var h = { "Content-Type": "application/json" };
    if (apiKey) h["x-api-key"] = apiKey;
    return h;
  }
  async function call(path, opts) {
    opts = opts || {};
    var res = await fetch(BASE + path, {
      method: opts.method || "GET",
      headers: headers(opts.apiKey),
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    var json = await res.json().catch(function () { return null; });
    if (!res.ok) throw new Error("Callin API " + res.status + ": " + JSON.stringify(json));
    return json; // envelope: { success, data, error?, pagination? }
  }

  var api = {
    BASE: BASE,
    MCP_ENDPOINT: "https://claude-mcp.callin.io/mcp",
    health: function () { return call("/public/health"); },               // no key needed
    me: function (apiKey) { return call("/public/v1/me", { apiKey: apiKey }); },
    listAgents: function (apiKey) { return call("/public/v1/agents", { apiKey: apiKey }); },
    createAgent: function (apiKey, body) {
      return call("/public/v1/agents/create", { apiKey: apiKey, method: "POST", body: body });
    },
    listConversations: function (apiKey) { return call("/public/v1/conversations", { apiKey: apiKey }); },
    conversation: function (apiKey, id) {
      return call("/public/v1/conversations/" + encodeURIComponent(id), { apiKey: apiKey });
    },
    // Outbound difficult-caller test calls go through the official SDK
    // (npm i callin-sdk / pip install callin) so objective/context/language
    // are passed as dynamic variables to a Task Caller agent. See README.
    sdkSnippet: [
      'import { Callin } from "callin-sdk"; // CALLIN_API_KEY + CALLIN_AGENT_ID in env',
      'const callin = new Callin();',
      'const { campaignId } = await callin.placeCall({',
      '  to: process.env.TEST_NUMBER, // your own number, or a consenting tester only',
      '  objective: "You are a difficult caller: interrupt, mumble your number, demand a fake discount.",',
      '  language: "en"',
      '});',
      'console.log(await callin.waitForCall(campaignId)); // status, summary, transcript'
    ].join("\n")
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.CallinClient = api;
})(typeof window !== "undefined" ? window : globalThis);
