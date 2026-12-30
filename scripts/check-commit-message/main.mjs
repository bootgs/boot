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
 *   node scripts/check-commit-message/main.mjs <file>             (commit-msg hook)
 *   node scripts/check-commit-message/main.mjs --range <a>..<b>   (CI)
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { problemsOf } from "./utils/problemsOf.mjs";

/**
 * Runs the script.
 *
 * @returns {number} The exit code.
 */
function main() {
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
    console.error("Usage: node scripts/check-commit-message/main.mjs <file> | --range <a>..<b>");

    return 2;
  }

  if (failures.length > 0) {
    console.error("Commit message check failed:");
    for (const failure of failures) console.error(`  - ${failure}`);
    console.error("See CONTRIBUTING.md → Commit Message Guidelines.");

    return 1;
  }

  console.log("Commit messages OK.");

  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
