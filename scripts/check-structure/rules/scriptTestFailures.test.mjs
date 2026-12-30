import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { scriptTestFailures } from "./scriptTestFailures.mjs";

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
  assert.deepEqual(scriptTestFailures(root), []);
});

const FUNCTION = "export function one() {\n  return 1;\n}\n";

test("accepts a function with tests next to it", () => {
  write("scripts/a/utils/one.mjs", FUNCTION);
  write("scripts/a/utils/one.test.mjs");
  write("scripts/a/rules/deep/two.mjs", FUNCTION);
  write("scripts/a/rules/deep/two.test.mjs");

  assert.deepEqual(scriptTestFailures(root), []);
});

test("does not ask tests of the entry file, a configuration file and a file without a function", () => {
  write("scripts/a/main.mjs", "function main() {\n  return 0;\n}\n");
  write("scripts/a/a.config.mjs", "export default {};\n");
  write("scripts/a/constants/list.mjs", "export const LIST = [];\n");
  write("scripts/a/utils/notes.md", FUNCTION);

  assert.deepEqual(scriptTestFailures(root), []);
});

test("rejects a function without tests, exported, local or async", () => {
  write("scripts/a/utils/one.mjs", FUNCTION);
  write("scripts/a/utils/two.mjs", "function two() {}\n");
  write("scripts/a/rules/three.mjs", "export async function three() {}\n");
  write("scripts/a/rules/other.test.mjs");

  assert.deepEqual(scriptTestFailures(root).sort(), [
    "scripts/a/rules/three.mjs: no tests; add scripts/a/rules/three.test.mjs",
    "scripts/a/utils/one.mjs: no tests; add scripts/a/utils/one.test.mjs",
    "scripts/a/utils/two.mjs: no tests; add scripts/a/utils/two.test.mjs"
  ]);
});
