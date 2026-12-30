import assert from "node:assert/strict";
import { test } from "node:test";
import { globMatches } from "./globMatches.mjs";

test("** at the end matches files at any depth", () => {
  assert.equal(globMatches("scripts/**", "scripts/README.md"), true);
  assert.equal(globMatches("scripts/**", "scripts/mutate/utils/git.mjs"), true);
  assert.equal(globMatches("scripts/**", "scripts"), false);
  assert.equal(globMatches("scripts/**", "docs/scripts/x.md"), false);
  assert.equal(globMatches("scripts/**", "scripts-old/x.mjs"), false);
});

test("* does not cross a folder", () => {
  assert.equal(globMatches("docs/*.md", "docs/testing.md"), true);
  assert.equal(globMatches("docs/*.md", "docs/guide/pipes.md"), false);
  assert.equal(globMatches("docs/*.md", "docs/testing.mdx"), false);
  assert.equal(globMatches("docs/*", "docs"), false);
});

test("** in the middle matches zero or more folders", () => {
  assert.equal(globMatches("src/**/*.ts", "src/index.ts"), true);
  assert.equal(globMatches("src/**/*.ts", "src/service/Router.ts"), true);
  assert.equal(globMatches("src/**/*.ts", "src/a/b/c/Router.ts"), true);
  assert.equal(globMatches("src/**/*.ts", "src/service/README.md"), false);
  assert.equal(globMatches("**/README.md", "README.md"), true);
  assert.equal(globMatches("**/README.md", "scripts/mutate/README.md"), true);
});

test("a pattern without a wildcard matches that path only", () => {
  assert.equal(globMatches("package.json", "package.json"), true);
  assert.equal(globMatches("package.json", "config/package.json"), false);
  assert.equal(globMatches("docs/readme", "docs/readme/README.uk.md"), false);
  assert.equal(globMatches("package.json", ""), false);
});

test("** alone matches every file", () => {
  assert.equal(globMatches("**", "a"), true);
  assert.equal(globMatches("**", "a/b/c.ts"), true);
  assert.equal(globMatches("**", ""), false);
});
