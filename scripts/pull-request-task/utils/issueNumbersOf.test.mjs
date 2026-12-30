import assert from "node:assert/strict";
import { test } from "node:test";
import { issueNumbersOf } from "./issueNumbersOf.mjs";

test("reads closing keywords and Refs from the description", () => {
  assert.deepEqual(
    issueNumbersOf("docs/notes", "Closes #12, fixes: #13.\nResolved #14\nRefs #15"),
    {
      linked: [12, 13, 14, 15],
      closing: [12, 13, 14]
    }
  );
});

test("reads the number of the branch, which closes nothing", () => {
  assert.deepEqual(issueNumbersOf("docs/187-trademark-notice", ""), { linked: [187], closing: [] });
  assert.deepEqual(issueNumbersOf("fix/9", "Closes #9"), { linked: [9], closing: [9] });
});

test("does not read the hint of the template or a number without a keyword", () => {
  const body =
    '## Summary\n\n<!-- Link the issue it resolves, e.g. "Closes #123". -->\n\nSee #7 and PR #8.';

  assert.deepEqual(issueNumbersOf("docs/notes", body), { linked: [], closing: [] });
});

test("does not read a longer word, another repository or a branch without a type", () => {
  assert.deepEqual(issueNumbersOf("docs/notes", "prefixes #5, Closes other/repo#6, Closes #x"), {
    linked: [],
    closing: []
  });
  assert.deepEqual(issueNumbersOf("187-notes", ""), { linked: [], closing: [] });
  assert.deepEqual(issueNumbersOf("docs/v2-notes", ""), { linked: [], closing: [] });
  assert.deepEqual(issueNumbersOf("dependabot/npm_and_yarn/vite-8.4.4", ""), {
    linked: [],
    closing: []
  });
});
