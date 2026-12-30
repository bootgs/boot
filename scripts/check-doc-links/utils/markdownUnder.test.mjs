import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { markdownUnder } from "./markdownUnder.mjs";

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

test("lists Markdown files and skips the ignored folders", () => {
  write("node_modules/pkg/README.md");
  write("CHANGELOG.md");
  write("notes.txt");

  assert.deepEqual(markdownUnder(root).sort(), [
    join(root, "docs", "design.md"),
    join(root, "docs", "guide", "My Page.md")
  ]);
});

test("does not follow a link to a folder or to a file", () => {
  symlinkSync("docs", join(root, "linked"));
  symlinkSync("design.md", join(root, "docs", "again.md"));

  assert.deepEqual(markdownUnder(root).sort(), [
    join(root, "docs", "design.md"),
    join(root, "docs", "guide", "My Page.md")
  ]);
});
