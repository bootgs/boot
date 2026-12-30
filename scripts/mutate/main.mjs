#!/usr/bin/env node
/**
 * Runs mutation testing (Stryker) on the lines of `src/` that the current branch changed.
 *
 * Stryker changes the code in small ways (`===` to `!==`, `a + b` to `a - b`, a block to `{}`) and
 * runs the tests against every such mutant. A mutant that no test fails on has survived: the line
 * is executed by the tests but its behaviour is not asserted.
 *
 * By default the script mutates only the lines added or changed since the merge base with `main`,
 * including uncommitted changes and new files. The report goes to `reports/mutation/`.
 *
 * Usage:
 *   pnpm run test:mutation                    lines changed since the merge base with main
 *   pnpm run test:mutation --base <ref>       lines changed since the merge base with <ref>
 *   pnpm run test:mutation <path> [<path>]    the given files, whole (Stryker `file:from-to` works too)
 *   pnpm run test:mutation --all              every file of src/ (slow)
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { changedRanges } from "./utils/changedRanges.mjs";
import { git } from "./utils/git.mjs";
import { isMutable } from "./utils/isMutable.mjs";
import { mutatePatterns } from "./utils/mutatePatterns.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

/**
 * Runs the script.
 *
 * @returns {number} The exit code.
 */
function main() {
  const { values, positionals } = parseArgs({
    options: {
      base: { type: "string", default: "main" },
      all: { type: "boolean", default: false }
    },
    allowPositionals: true
  });
  const args = ["exec", "stryker", "run", join("scripts", "mutate", "stryker.config.mjs")];

  if (!values.all) {
    let patterns = positionals;

    if (patterns.length === 0) {
      const base = git(ROOT, ["merge-base", values.base, "HEAD"]).trim();
      const untracked = git(ROOT, ["ls-files", "--others", "--exclude-standard", "--", "src"])
        .split("\n")
        .filter(isMutable);

      patterns = mutatePatterns(
        changedRanges(git(ROOT, ["diff", "-U0", "--no-color", "--no-ext-diff", base, "--", "src"])),
        untracked
      ).filter((pattern) => existsSync(join(ROOT, pattern.replace(/:\d+-\d+$/, ""))));
    }

    if (patterns.length === 0) {
      console.log(`No changed lines under src/ since ${values.base}: nothing to mutate.`);

      return 0;
    }

    console.log(`Mutating:\n${patterns.map((pattern) => `  ${pattern}`).join("\n")}\n`);
    args.push("--mutate", patterns.join(","));
  }

  return spawnSync("pnpm", args, { cwd: ROOT, stdio: "inherit" }).status ?? 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
