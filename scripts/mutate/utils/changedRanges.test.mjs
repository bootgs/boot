import assert from "node:assert/strict";
import { test } from "node:test";
import { changedRanges } from "./changedRanges.mjs";

/**
 * Builds the part of a `git diff` output that belongs to one file.
 *
 * @param   {string}   path - Path of the file, relative to the repository root.
 * @param   {string[]} hunks - Hunk headers, for example `@@ -1 +1,2 @@`.
 * @returns {string}   The diff text.
 */
function diffOf(path, hunks) {
  return [
    `diff --git a/${path} b/${path}`,
    "index 1111111..2222222 100644",
    `--- a/${path}`,
    `+++ b/${path}`,
    ...hunks.flatMap((hunk) => [hunk, "+changed"])
  ].join("\n");
}

test("reads the added and changed lines of each hunk", () => {
  const diff = diffOf("src/service/Router.ts", [
    "@@ -10,2 +10,3 @@ export class Router {",
    "@@ -40 +41 @@",
    "@@ -50,0 +52,4 @@"
  ]);

  assert.deepEqual(
    [...changedRanges(diff)],
    [
      [
        "src/service/Router.ts",
        [
          [10, 12],
          [41, 41],
          [52, 55]
        ]
      ]
    ]
  );
});

test("gives no range for a hunk that only deletes lines", () => {
  assert.equal(changedRanges(diffOf("src/service/Router.ts", ["@@ -10,3 +9,0 @@"])).size, 0);
});

test("skips deleted files and files that are not mutable", () => {
  const diff = [
    diffOf("src/service/index.ts", ["@@ -1 +1,2 @@"]),
    diffOf("test/unit/Router.positive.unit.test.ts", ["@@ -1 +1,2 @@"]),
    "diff --git a/src/service/Gone.ts b/src/service/Gone.ts",
    "--- a/src/service/Gone.ts",
    "+++ /dev/null",
    "@@ -1,5 +0,0 @@",
    diffOf("src/service/PathMatcher.ts", ["@@ -3 +3 @@"])
  ].join("\n");

  assert.deepEqual([...changedRanges(diff).keys()], ["src/service/PathMatcher.ts"]);
});

test("an empty diff gives no ranges", () => {
  assert.equal(changedRanges("").size, 0);
});
