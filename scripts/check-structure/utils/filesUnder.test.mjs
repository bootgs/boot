import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { filesUnder } from "./filesUnder.mjs";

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

test("lists the files of a folder and of its subfolders", () => {
  write("a/one.ts");
  write("a/b/two.ts");
  write("a/b/c/three.json");

  assert.deepEqual(filesUnder(join(root, "a")).sort(), [
    join(root, "a", "b", "c", "three.json"),
    join(root, "a", "b", "two.ts"),
    join(root, "a", "one.ts")
  ]);
});

test("gives an empty list for a folder that does not exist", () => {
  assert.deepEqual(filesUnder(join(root, "missing")), []);
});
