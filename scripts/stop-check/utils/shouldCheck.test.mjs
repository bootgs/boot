import assert from "node:assert/strict";
import { test } from "node:test";
import { shouldCheck } from "./shouldCheck.mjs";

test("checks for an input that is an object", () => {
  assert.equal(shouldCheck({ session_id: "a", stop_hook_active: false }), true);
  assert.equal(shouldCheck({}), true);
});

test("checks again when the assistant goes on because of this hook", () => {
  assert.equal(shouldCheck({ session_id: "a", stop_hook_active: true }), true);
});

test("does not check for an input that is not an object", () => {
  for (const input of [null, undefined, "text", 1, true, []]) {
    assert.equal(shouldCheck(input), false, String(input));
  }
});
