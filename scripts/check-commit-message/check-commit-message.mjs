#!/usr/bin/env node
/**
 * Checks commit messages against the rules in CONTRIBUTING.md → Commit Message Guidelines.
 *
 * The header must be `<type>(<scope>)!: <description>` with a known type and no trailing period.
 * In file mode (the commit-msg hook) the message must also carry a `Signed-off-by:` trailer; in range
 * mode the sign-off is left to the `dco` workflow, which knows which authors are bots.
 *
 * Merge commits, `Revert "..."` commits and `fixup!`/`squash!` commits are skipped.
 *
 * Usage:
 *   node scripts/check-commit-message/check-commit-message.mjs <file>             (commit-msg hook)
 *   node scripts/check-commit-message/check-commit-message.mjs --range <a>..<b>   (CI)
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

/**
 * Commit types from CONTRIBUTING.md → Commit Types; keep in step with HEADER below.
 */
const TYPES = ["feat", "fix", "docs", "style", "refactor", "perf", "test", "build", "ci", "chore"];

const HEADER =
  /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore)(\([a-z0-9._/-]+\))?!?: \S.*$/;

const SKIPPED = /^(Merge |Revert "|fixup! |squash! )/;

/**
 * Lists what is wrong with one commit message.
 *
 * @param   {string}   message - The full commit message.
 * @param   {boolean}  requireSignOff - Whether a `Signed-off-by:` trailer is required.
 * @returns {string[]} The problems found; empty when the message is valid.
 */
function problemsOf(message, requireSignOff) {
  const lines = message.split("\n").filter((line) => !line.startsWith("#"));
  const header = (lines[0] ?? "").trim();

  if (SKIPPED.test(header)) return [];

  const problems = [];

  if (!HEADER.test(header)) {
    problems.push(
      `header is not "<type>(<scope>): <description>" with a type of: ${TYPES.join(", ")}`
    );
  } else if (header.endsWith(".")) {
    problems.push("header ends with a period");
  }

  if (requireSignOff && !lines.some((line) => /^Signed-off-by: .+ <.+>$/.test(line.trim()))) {
    problems.push('no "Signed-off-by:" trailer (commit with `git commit -s`)');
  }

  return problems;
}

const args = process.argv.slice(2);
const failures = [];

if (args[0] === "--range" && args[1]) {
  const log = execFileSync("git", ["log", "--no-merges", "--format=%h%x1f%B%x1e", args[1]], {
    encoding: "utf8"
  });

  for (const record of log.split("\x1e")) {
    const [hash, message] = record.trim().split("\x1f");

    if (!hash || message === undefined) continue;

    for (const problem of problemsOf(message, false)) {
      failures.push(`${hash} "${message.split("\n")[0]}": ${problem}`);
    }
  }
} else if (args[0]) {
  const message = readFileSync(args[0], "utf8");

  for (const problem of problemsOf(message, true)) failures.push(problem);
} else {
  console.error("Usage: check-commit-message.mjs <file> | --range <a>..<b>");
  process.exit(2);
}

if (failures.length > 0) {
  console.error("Commit message check failed:");
  for (const failure of failures) console.error(`  - ${failure}`);
  console.error("See CONTRIBUTING.md → Commit Message Guidelines.");
  process.exit(1);
}

console.log("Commit messages OK.");
