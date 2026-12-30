import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { testNameFailures } from "./testNameFailures.mjs";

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
  assert.deepEqual(testNameFailures(root), []);
});

test("accepts test files with the suffix of their folder", () => {
  write("test/unit/service/Router/Router.positive.unit.test.ts");
  write("test/integration/Boot.positive.integration.test.ts");
  write("test/unit/service/fixture.json");
  write("test/Legacy.test.ts");

  assert.deepEqual(testNameFailures(root), []);
});

test("rejects a test file with the suffix of the other folder or with none", () => {
  write("test/unit/Router.integration.test.ts");
  write("test/unit/deep/helpers.ts");
  write("test/integration/Boot.unit.test.ts");

  const failures = testNameFailures(root);

  assert.equal(failures.length, 3);
  assert.ok(
    failures.some((failure) => failure.startsWith(join("test", "unit", "deep", "helpers.ts")))
  );
});
