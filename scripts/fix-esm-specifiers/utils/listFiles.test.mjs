// SPDX-License-Identifier: Apache-2.0
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { listFiles } from "./listFiles.mjs";

let root;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "fix-esm-specifiers-"));
  mkdirSync(join(root, "service"));

  for (const name of ["index.js", "index.d.ts", "index.js.map", "service/Router.js", "notes.ts"]) {
    writeFileSync(join(root, name), "");
  }
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

test("lists the .js and .d.ts files of a folder and of its subfolders", () => {
  assert.deepEqual(listFiles(root).sort(), [
    join(root, "index.d.ts"),
    join(root, "index.js"),
    join(root, "service", "Router.js")
  ]);
});
