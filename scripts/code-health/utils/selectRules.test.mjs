import assert from "node:assert/strict";
import { test } from "node:test";
import { selectRules } from "./selectRules.mjs";

const RULES = [{ id: "a" }, { id: "b" }, { id: "c" }];

test("no ids ask for every rule", () => {
  assert.deepEqual(selectRules(RULES, []), RULES);
});

test("gives the rules asked for, in the order they run and each one once", () => {
  assert.deepEqual(selectRules(RULES, ["c", "a", "c"]), [{ id: "a" }, { id: "c" }]);
});

test("an unknown id is an error that lists the rules", () => {
  assert.throws(() => selectRules(RULES, ["a", "x", "y"]), {
    message: "unknown rule: x, y; the rules are: a, b, c"
  });
});
