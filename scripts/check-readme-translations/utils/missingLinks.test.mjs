import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { missingLinks } from "./missingLinks.mjs";

let dir;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "check-readme-translations-"));
  mkdirSync(join(dir, "docs"));
  writeFileSync(join(dir, "docs", "logo.svg"), "");
  writeFileSync(join(dir, "LICENSE"), "");
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

test("accepts links, images and attributes that resolve", () => {
  const lines = [
    "[licence](LICENSE) ![logo](docs/logo.svg) [anchor](LICENSE#terms)",
    '<a href="LICENSE"><img src="docs/logo.svg" srcset="docs/logo.svg 1x, docs/logo.svg 2x"></a>'
  ];

  assert.deepEqual(missingLinks(lines, dir), []);
});

test("reports the targets that are missing, as written", () => {
  const lines = [
    "[guide](docs/guide/README.md) [licence](LICENSE)",
    '<img src="docs/gone.svg" srcset="docs/logo.svg 1x, docs/gone@2x.svg 2x">'
  ];

  assert.deepEqual(missingLinks(lines, dir), [
    "docs/guide/README.md",
    "docs/gone.svg",
    "docs/gone@2x.svg"
  ]);
});

test("does not check absolute URLs, anchors and code blocks", () => {
  const lines = [
    "[a](https://example.com) [b](mailto:a@example.com) [c](#usage) [d](//cdn.example.com/x.js)",
    "```md",
    "[e](missing.md)",
    "```"
  ];

  assert.deepEqual(missingLinks(lines, dir), []);
});
