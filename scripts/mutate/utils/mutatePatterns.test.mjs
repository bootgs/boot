import assert from "node:assert/strict";
import { test } from "node:test";
import { mutatePatterns } from "./mutatePatterns.mjs";

test("builds one pattern for each range and one for each whole file", () => {
  const ranges = new Map([
    [
      "src/a.ts",
      [
        [3, 7],
        [20, 20]
      ]
    ],
    ["src/b.ts", [[1, 2]]]
  ]);

  assert.deepEqual(mutatePatterns(ranges, ["src/new.ts"]), [
    "src/new.ts",
    "src/a.ts:3-7",
    "src/a.ts:20-20",
    "src/b.ts:1-2"
  ]);
});

test("a whole file is not listed again by its ranges", () => {
  assert.deepEqual(mutatePatterns(new Map([["src/a.ts", [[3, 7]]]]), ["src/a.ts"]), ["src/a.ts"]);
});
