import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { agentRuleFailures } from "./agentRuleFailures.mjs";

let root;

/**
 * Writes the AGENTS.md of the fixture repository with a number of rules.
 *
 * @param {number} count - How many items the section of rules has.
 * @param {string} [heading] - Heading of that section.
 */
function agents(count, heading = "Rules that always apply") {
  const rules = Array.from({ length: count }, (_, index) => `- Rule ${index + 1}\n  goes on here.`);

  writeFileSync(
    join(root, "AGENTS.md"),
    [
      "# AGENTS.md",
      "",
      "## Checks",
      "",
      "- Not a rule.",
      "",
      `## ${heading}`,
      "",
      ...rules,
      ""
    ].join("\n")
  );
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "code-health-"));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

test("a repository without AGENTS.md has no failures", () => {
  assert.deepEqual(agentRuleFailures(root), []);
});

test("the limit of items passes, and items of another section do not count", () => {
  agents(7);

  assert.deepEqual(agentRuleFailures(root), []);
});

test("one item over the limit fails and names the number", () => {
  agents(8);

  const failures = agentRuleFailures(root);

  assert.equal(failures.length, 1);
  assert.match(
    failures[0],
    /^AGENTS\.md: "Rules that always apply" has 8 items and the limit is 7/
  );
});

test("a missing section fails", () => {
  agents(2, "Rules");

  assert.deepEqual(agentRuleFailures(root), [
    'AGENTS.md: the section "## Rules that always apply" is missing'
  ]);
});
