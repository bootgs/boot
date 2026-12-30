import assert from "node:assert/strict";
import { test } from "node:test";
import { issueProblem } from "./issueProblem.mjs";

test("an open issue has no problem", () => {
  assert.equal(issueProblem(12, { number: 12, state: "open" }), "");
});

test("a missing issue, a pull request and a closed issue are problems", () => {
  assert.equal(issueProblem(12, null), "#12 does not exist");
  assert.match(
    issueProblem(12, { state: "open", pull_request: { url: "x" } }),
    /#12 is a pull request/
  );
  assert.match(issueProblem(12, { state: "closed" }), /issue #12 is closed/);
  assert.equal(issueProblem(12, "open"), "#12 does not exist");
});
