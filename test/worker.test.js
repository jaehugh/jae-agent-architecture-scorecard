import test from "node:test";
import assert from "node:assert/strict";
import { scoreAnswers, routeRequest } from "../src/index.js";

test("scores complete yes assessment at 100", () => {
  const answers = Object.fromEntries(Array.from({ length: 12 }, (_, index) => [`factor-${String(index + 1).padStart(2, "0")}`, "yes"]));
  const result = scoreAnswers(answers);
  assert.equal(result.score, 100);
  assert.equal(result.completion, 100);
});

test("partial and no answers create priorities", () => {
  const result = scoreAnswers({ "factor-01": "partial", "factor-02": "no" });
  assert.ok(result.priorities.length >= 2);
  assert.equal(result.completion, 17);
});

test("score API rejects invalid answers", async () => {
  const response = await routeRequest(new Request("https://example.com/api/score", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ answers: { "factor-01": "maybe" } }) }));
  assert.equal(response.status, 400);
});

test("health endpoint is available", async () => {
  const response = await routeRequest(new Request("https://example.com/health"));
  assert.equal(response.status, 200);
});
