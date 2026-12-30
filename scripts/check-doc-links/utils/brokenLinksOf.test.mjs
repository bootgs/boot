import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { brokenLinksOf } from "./brokenLinksOf.mjs";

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
  root = mkdtempSync(join(tmpdir(), "check-doc-links-"));
  write("docs/design.md");
  write("docs/guide/My Page.md");
  write("src/service/Router.ts");
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

test("accepts links that resolve from the folder of the file", () => {
  const text = [
    "[design](design.md) [router](../src/service/Router.ts#L10) ![logo](design.md 'title')",
    '[page](guide/My%20Page.md) [titled](design.md "Design") [angle](<design.md>)'
  ].join("\n");

  assert.deepEqual(brokenLinksOf(text, join(root, "docs")), []);
});

test("reports a link whose target is missing, as written", () => {
  const text = "[a](missing.md) and [b](../src/service/Gone.ts#L1)";

  assert.deepEqual(brokenLinksOf(text, join(root, "docs")), [
    "missing.md",
    "../src/service/Gone.ts#L1"
  ]);
});

test("does not check external links, anchors and root-relative links", () => {
  const text = "[a](https://example.com/x.md) [b](mailto:a@example.com) [c](#section) [d](/x.md)";

  assert.deepEqual(brokenLinksOf(text, root), []);
});

test("does not check link syntax inside code", () => {
  const text = "`[a](missing.md)`\n\n```md\n[b](missing.md)\n```\n\n~~~\n[c](missing.md)\n~~~\n";

  assert.deepEqual(brokenLinksOf(text, root), []);
});
