import assert from "node:assert/strict";
import { test } from "node:test";
import { shouldCheck } from "./shouldCheck.mjs";

test("checks on a first stop", () => {
  assert.equal(shouldCheck({ session_id: "a", stop_hook_active: false }), true);
  assert.equal(shouldCheck({ session_id: "a" }), true);
  assert.equal(shouldCheck({}), true);
});

test("does not check again when the assistant goes on because of this hook", () => {
  assert.equal(shouldCheck({ session_id: "a", stop_hook_active: true }), false);
});

test("only the boolean true counts as active", () => {
  assert.equal(shouldCheck({ stop_hook_active: "true" }), true);
  assert.equal(shouldCheck({ stop_hook_active: 1 }), true);
});

test("does not check for an input that is not an object", () => {
  for (const input of [null, undefined, "text", 1, true, []]) {
    assert.equal(shouldCheck(input), false, String(input));
  }
});
