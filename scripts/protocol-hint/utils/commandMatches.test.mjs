import assert from "node:assert/strict";
import { test } from "node:test";
import { commandMatches } from "./commandMatches.mjs";

test("matches the command at the start of the line and after a separator", () => {
  assert.ok(commandMatches("git commit", "git commit -s -m 'docs: add a page'"));
  assert.ok(commandMatches("git commit", "cd repo && git commit -s"));
  assert.ok(commandMatches("git commit", "git add a.md; git  commit"));
  assert.ok(commandMatches("gh pr create", "(gh pr create --base develop)"));
});

test("matches after variable assignments and on a later line", () => {
  assert.ok(commandMatches("git commit", "GIT_EDITOR=true CI=1 git commit -s"));
  assert.ok(commandMatches("git commit", "git add a.md\ngit commit -s"));
});

test("does not match the words as an argument or as text of another command", () => {
  assert.ok(!commandMatches("git commit", 'echo "git commit"'));
  assert.ok(!commandMatches("git commit", "grep -n git commit file"));
  assert.ok(!commandMatches("git commit", "cat > a.md <<EOF\n  - git commit\nEOF"));
  assert.ok(!commandMatches("git commit", "CI=1"));
});

test("does not match a longer word, another order or an empty command", () => {
  assert.ok(!commandMatches("git commit", "git commit-tree HEAD"));
  assert.ok(!commandMatches("git commit", "legit commit"));
  assert.ok(!commandMatches("git commit", "git -C repo commit"));
  assert.ok(!commandMatches("git commit", "git log"));
  assert.ok(!commandMatches("", "git commit"));
});

test("takes the characters of the command as they are", () => {
  assert.ok(commandMatches("a.b", "a.b now"));
  assert.ok(!commandMatches("a.b", "axb now"));
});
