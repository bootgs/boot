import assert from "node:assert/strict";
import { test } from "node:test";
import { isMutable } from "./isMutable.mjs";

test("mutates source files only", () => {
  assert.equal(isMutable("src/service/Router.ts"), true);

  for (const path of [
    "src/index.ts",
    "src/service/index.ts",
    "src/types/global.d.ts",
    "src/exceptions/README.md",
    "test/unit/service/Router.positive.unit.test.ts",
    "scripts/mutate/main.mjs"
  ]) {
    assert.equal(isMutable(path), false, path);
  }
});
