import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { scriptIndexFailures } from "./scriptIndexFailures.mjs";

let root;

/**
 * Writes a file of the fixture repository, with its folders.
 *
 * @param {string} path - Path relative to the fixture root.
 * @param {string} [text] - Content of the file.
 */
function write(path, text = "") {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "check-structure-"));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

test("an empty repository has no failures", () => {
  assert.deepEqual(scriptIndexFailures(root), []);
});

test("accepts an index that links the README of every script folder", () => {
  write("scripts/README.md", "| [`a`](a/README.md) | A |\n| [`b-c`](b-c/README.md) | B |\n");
  write("scripts/a/README.md");
  write("scripts/b-c/README.md");

  assert.deepEqual(scriptIndexFailures(root), []);
});

test("rejects a script folder that the index does not link", () => {
  write("scripts/README.md", "| [`a`](a/README.md) | A |\n| `b` | named, not linked |\n");
  write("scripts/a/README.md");
  write("scripts/b/README.md");

  assert.deepEqual(scriptIndexFailures(root), [
    "scripts/b/: no row in scripts/README.md that links b/README.md"
  ]);
});

test("a link of a longer name does not count for a shorter one", () => {
  write("scripts/README.md", "[`check-a`](check-a/README.md)\n");
  write("scripts/check-a/README.md");
  write("scripts/a/README.md");

  assert.deepEqual(scriptIndexFailures(root), [
    "scripts/a/: no row in scripts/README.md that links a/README.md"
  ]);
});

test("rejects every folder when the index is missing", () => {
  write("scripts/a/README.md");

  assert.equal(scriptIndexFailures(root).length, 1);
});
