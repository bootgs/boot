import assert from "node:assert/strict";
import { test } from "node:test";
import { problemsOf } from "./problemsOf.mjs";

const SIGN_OFF = "Signed-off-by: Ada Lovelace <ada@example.com>";

test("accepts a header with a type, a scope and a breaking mark", () => {
  for (const header of [
    "feat: add a router",
    "fix(router): match a trailing slash",
    "refactor(service/router)!: drop the legacy matcher",
    "chore(deps-dev): bump vitest to 5.1.2"
  ]) {
    assert.deepEqual(problemsOf(header, false), [], header);
  }
});

test("rejects an unknown type, a missing space, an empty description and an upper-case scope", () => {
  for (const header of [
    "feature: add a router",
    "fix:no space",
    "fix: ",
    "fix(Router): match",
    "add a router"
  ]) {
    const problems = problemsOf(header, false);

    assert.equal(problems.length, 1, header);
    assert.match(problems[0], /^header is not/);
  }
});

test("rejects a header that ends with a period", () => {
  assert.deepEqual(problemsOf("docs: describe the router.", false), ["header ends with a period"]);
});

test("skips merge, revert, fixup and squash commits", () => {
  for (const header of [
    "Merge pull request #1 from a/b",
    'Revert "feat: add a router"',
    "fixup! feat: add a router",
    "squash! feat: add a router"
  ]) {
    assert.deepEqual(problemsOf(header, true), [], header);
  }
});

test("requires a sign-off only when asked to", () => {
  assert.deepEqual(problemsOf("feat: add a router", false), []);
  assert.deepEqual(problemsOf(`feat: add a router\n\n${SIGN_OFF}`, true), []);

  const problems = problemsOf("feat: add a router\n\nBody.", true);

  assert.equal(problems.length, 1);
  assert.match(problems[0], /Signed-off-by/);
});

test("does not take a sign-off without an address", () => {
  assert.equal(problemsOf("feat: add a router\n\nSigned-off-by: Ada Lovelace", true).length, 1);
});

test("ignores the comment lines that git adds to the message file", () => {
  const message = `# Please enter the commit message\nfeat: add a router\n\n${SIGN_OFF}\n# On branch main`;

  assert.deepEqual(problemsOf(message, true), []);
});

test("reports a bad header and a missing sign-off together", () => {
  assert.equal(problemsOf("add a router", true).length, 2);
});
