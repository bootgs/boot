import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { scriptFolderFailures } from "./scriptFolderFailures.mjs";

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
  root = mkdtempSync(join(tmpdir(), "code-health-"));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

test("an empty repository has no failures", () => {
  assert.deepEqual(scriptFolderFailures(root), []);
});

test("accepts a script folder with a README and a script", () => {
  write("scripts/README.md");
  write("scripts/REVIEW.md");
  write("scripts/check-thing/README.md");
  write("scripts/check-thing/main.mjs");
  write("scripts/check-thing/thing.config.mjs");
  write("scripts/check-thing/utils/thingOf.mjs");
  write("scripts/check-thing/utils/thingOf.test.mjs");
  write("scripts/hook/README.md");
  write("scripts/hook/hook.sh");

  assert.deepEqual(scriptFolderFailures(root), []);
});

test("rejects a loose script, a folder without a README and a folder with a README only", () => {
  write("scripts/loose.mjs");
  write("scripts/no-readme/main.mjs");
  write("scripts/readme-only/README.md");

  assert.deepEqual(scriptFolderFailures(root).sort(), [
    "scripts/loose.mjs: a script lives in its own folder, scripts/<name>/",
    "scripts/no-readme/: README.md is missing",
    "scripts/readme-only/: the folder holds no script"
  ]);
});

test("rejects a .mjs file next to main.mjs that is not a configuration file", () => {
  write("scripts/check-thing/README.md");
  write("scripts/check-thing/main.mjs");
  write("scripts/check-thing/thingOf.mjs");
  write("scripts/check-thing/thingOf.test.mjs");

  const failures = scriptFolderFailures(root).sort();

  assert.equal(failures.length, 2);
  assert.match(failures[0], /^scripts\/check-thing\/thingOf\.mjs: the entry file is main\.mjs/);
  assert.match(failures[1], /^scripts\/check-thing\/thingOf\.test\.mjs: /);
});
