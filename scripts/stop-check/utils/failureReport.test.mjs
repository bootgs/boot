import assert from "node:assert/strict";
import { test } from "node:test";
import { failureReport } from "./failureReport.mjs";

const HEAD = [
  "The checks of the changed files failed (lefthook run changed).",
  "Fix the cause, then finish. Do not change or skip a check to make it pass.",
  "Run `pnpm run check:changed` to see the result again.",
  ""
];

test("gives the instructions and the output without empty lines", () => {
  const output = "\n  eslint  \n\n  src/a.ts: error\n   \n✗ eslint\n";

  assert.equal(
    failureReport(output, 10),
    [...HEAD, "  eslint", "  src/a.ts: error", "✗ eslint"].join("\n")
  );
});

test("keeps the last lines of a long output and says how many it left out", () => {
  const output = ["one", "two", "three", "four", "five"].join("\n");

  assert.equal(
    failureReport(output, 2),
    [...HEAD, "... 3 earlier lines left out ...", "four", "five"].join("\n")
  );
});

test("an output at the limit is kept whole", () => {
  assert.equal(failureReport("one\ntwo", 2), [...HEAD, "one", "two"].join("\n"));
});

test("an empty output gives the instructions only", () => {
  assert.equal(failureReport("", 5), HEAD.join("\n"));
});
