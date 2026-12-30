// SPDX-License-Identifier: Apache-2.0
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { fullySpecify } from "./fullySpecify.mjs";

let root;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "fix-esm-specifiers-"));
  mkdirSync(join(root, "service"));
  mkdirSync(join(root, "empty"));

  for (const name of [
    "index.js",
    "index.d.ts",
    "Router.js",
    "Router.d.ts",
    "types.d.ts",
    "service/index.js",
    "service/index.d.ts"
  ]) {
    writeFileSync(join(root, name), "");
  }
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

test("adds .js to a specifier of a file", () => {
  assert.equal(fullySpecify(join(root, "index.js"), "./Router"), "./Router.js");
  assert.equal(fullySpecify(join(root, "service", "index.js"), "../Router"), "../Router.js");
});

test("adds /index.js to a specifier of a folder, with or without a trailing slash", () => {
  assert.equal(fullySpecify(join(root, "index.js"), "./service"), "./service/index.js");
  assert.equal(fullySpecify(join(root, "index.js"), "./service/"), "./service/index.js");
});

test("resolves a declaration file against the .d.ts files and still writes .js", () => {
  assert.equal(fullySpecify(join(root, "index.d.ts"), "./types"), "./types.js");
  assert.equal(fullySpecify(join(root, "index.d.ts"), "./service"), "./service/index.js");
});

test("leaves a specifier that already has an extension", () => {
  for (const specifier of ["./Router.js", "./Router.mjs", "./Router.cjs", "./data.json"]) {
    assert.equal(fullySpecify(join(root, "index.js"), specifier), specifier);
  }
});

test("leaves a specifier that resolves to nothing", () => {
  assert.equal(fullySpecify(join(root, "index.js"), "./Gone"), "./Gone");
  assert.equal(fullySpecify(join(root, "index.js"), "./empty"), "./empty");
  assert.equal(fullySpecify(join(root, "index.js"), "./types"), "./types");
});
