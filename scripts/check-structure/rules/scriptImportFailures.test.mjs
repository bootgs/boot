import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { scriptImportFailures } from "./scriptImportFailures.mjs";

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
  assert.deepEqual(scriptImportFailures(root), []);
});

test("accepts imports of Node.js modules, of packages and of files of the same script", () => {
  write(
    "scripts/a/main.mjs",
    [
      'import { join } from "node:path";',
      'import { run } from "some-package";',
      'import { one } from "./utils/one.mjs";',
      'const config = await import("./a.config.mjs");'
    ].join("\n")
  );
  write(
    "scripts/a/utils/one.mjs",
    'import { two } from "./two.mjs";\nimport { LIST } from "../constants/list.mjs";\n'
  );
  write("scripts/a/utils/one.test.mjs", 'import { one } from "./one.mjs";\n');

  assert.deepEqual(scriptImportFailures(root), []);
});

test("rejects an import from another script, in code and in a test", () => {
  write("scripts/a/main.mjs", 'import { filesUnder } from "../b/utils/filesUnder.mjs";\n');
  write("scripts/a/utils/one.test.mjs", "import { two } from '../../b/utils/two.mjs';\n");

  assert.deepEqual(scriptImportFailures(root).sort(), [
    "scripts/a/main.mjs: import of ../b/utils/filesUnder.mjs leaves scripts/a/; a script is self-contained",
    "scripts/a/utils/one.test.mjs: import of ../../b/utils/two.mjs leaves scripts/a/; a script is self-contained"
  ]);
});

test("rejects an import from the project, static, dynamic or for a side effect", () => {
  write("scripts/a/main.mjs", 'import { Router } from "../../src/service/Router.ts";\n');
  write(
    "scripts/a/utils/one.mjs",
    'const config = await import("../../../config/vite/index.ts");\n'
  );
  write("scripts/a/utils/two.mjs", 'import "../../../package.json";\n');

  assert.equal(scriptImportFailures(root).length, 3);
});

test("rejects a folder whose name only starts with the name of the script", () => {
  write("scripts/a/main.mjs", 'import { one } from "../a-b/utils/one.mjs";\n');

  assert.equal(scriptImportFailures(root).length, 1);
});

test("reads a multi-line import and skips import syntax inside a string", () => {
  write(
    "scripts/a/main.mjs",
    [
      "import {",
      "  one,",
      "  two",
      '} from "../b/utils/one.mjs";',
      "const text = 'import { x } from \"../../src/x.ts\"';"
    ].join("\n")
  );

  assert.deepEqual(scriptImportFailures(root), [
    "scripts/a/main.mjs: import of ../b/utils/one.mjs leaves scripts/a/; a script is self-contained"
  ]);
});
