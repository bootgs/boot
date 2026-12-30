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
export function problemsOf(message, requireSignOff) {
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
