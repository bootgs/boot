import assert from "node:assert/strict";
import { test } from "node:test";
import { fileName } from "./fileName.mjs";

test("names the README of a language", () => {
  assert.equal(fileName(null), "README.md");
  assert.equal(fileName("zh-TW"), "docs/readme/README.zh-TW.md");
});
