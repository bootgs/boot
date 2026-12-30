import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { scriptFileFailures } from "./scriptFileFailures.mjs";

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
  assert.deepEqual(scriptFileFailures(root), []);
});

test("accepts a file with one function, a file with none and a test file with several", () => {
  write("scripts/check-thing/main.mjs", "function main() {\n  return 0;\n}\n");
  write("scripts/check-thing/utils/thingOf.mjs", "export function thingOf() {\n  return 1;\n}\n");
  write("scripts/check-thing/thing.config.mjs", "export default { functionName: null };\n");
  write("scripts/check-thing/utils/thingOf.test.mjs", "function a() {}\nfunction b() {}\n");
  write("scripts/README.md", "function a() {}\nfunction b() {}\n");

  assert.deepEqual(scriptFileFailures(root), []);
});

test("rejects a file with two functions, exported, async or local", () => {
  write("scripts/a/utils/a.mjs", "export function one() {}\n\nfunction two() {}\n");
  write(
    "scripts/b/b.mjs",
    "export async function one() {}\nasync function two() {}\nfunction three() {}\n"
  );

  assert.deepEqual(scriptFileFailures(root).sort(), [
    "scripts/a/utils/a.mjs: 2 functions in one file; a function has a file of its own",
    "scripts/b/b.mjs: 3 functions in one file; a function has a file of its own"
  ]);
});

test("does not count a nested function or a word in a comment", () => {
  write(
    "scripts/a/a.mjs",
    "// function of the script\nexport function one() {\n  function inner() {}\n\n  return inner;\n}\n"
  );

  assert.deepEqual(scriptFileFailures(root), []);
});
