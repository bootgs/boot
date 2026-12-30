import assert from "node:assert/strict";
import { test } from "node:test";
import { segmentMatches } from "./segmentMatches.mjs";

test("a pattern without a wildcard matches the same name only", () => {
  assert.equal(segmentMatches("package.json", "package.json"), true);
  assert.equal(segmentMatches("package.json", "packageXjson"), false);
  assert.equal(segmentMatches("src", "src-old"), false);
});

test("* matches any number of characters, none included", () => {
  assert.equal(segmentMatches("*", "anything.ts"), true);
  assert.equal(segmentMatches("*", ""), true);
  assert.equal(segmentMatches("*.md", "testing.md"), true);
  assert.equal(segmentMatches("*.md", ".md"), true);
  assert.equal(segmentMatches("*.md", "testing.mdx"), false);
  assert.equal(segmentMatches("README.*", "README.uk.md"), true);
});

test("several wildcards match their parts in order", () => {
  assert.equal(segmentMatches("*.unit.*.ts", "Router.unit.test.ts"), true);
  assert.equal(segmentMatches("a*b*c", "a-b-b-c"), true);
  assert.equal(segmentMatches("a*b*c", "a-c-b"), false);
  assert.equal(segmentMatches("a*b*c", "ac"), false);
});

test("the start and the end of a name are not used twice", () => {
  assert.equal(segmentMatches("ab*ba", "aba"), false);
  assert.equal(segmentMatches("a*a", "a"), false);
  assert.equal(segmentMatches("a*b*a", "aba"), true);
  assert.equal(segmentMatches("a*ab*a", "aba"), false);
});

test("characters of a regular expression match themselves", () => {
  assert.equal(segmentMatches("a+b(c)[d].ts", "a+b(c)[d].ts"), true);
  assert.equal(segmentMatches("a.ts", "abts"), false);
});
