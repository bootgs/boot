import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const HEADING = "Rules that always apply";
const LIMIT = 7;

/**
 * Checks that the list of rules in `AGENTS.md` that no tool checks stays short.
 *
 * A rule that a script, a lint rule, a git hook or a CI job can check belongs there, and the steps
 * of one kind of work belong in a protocol (docs/protocols/add-rule.md). The limit makes the author
 * of one more rule decide that first.
 *
 * @param   {string}   root - Absolute path of the repository root.
 * @returns {string[]} The failures found; empty when the rule holds.
 */
export function agentRuleFailures(root) {
  const path = join(root, "AGENTS.md");

  if (!existsSync(path)) return [];

  const section = readFileSync(path, "utf8")
    .split(/^## /m)
    .find((part) => part.startsWith(`${HEADING}\n`));

  if (section === undefined) return [`AGENTS.md: the section "## ${HEADING}" is missing`];

  const items = section.split("\n").filter((line) => /^[-*] \S/.test(line)).length;

  if (items <= LIMIT) return [];

  return [
    `AGENTS.md: "${HEADING}" has ${items} items and the limit is ${LIMIT}; ` +
      "make a rule that a tool can check a script, and steps of one kind of work a protocol " +
      "(docs/protocols/add-rule.md)"
  ];
}
