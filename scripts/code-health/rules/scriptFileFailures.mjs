import { readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { filesUnder } from "../utils/filesUnder.mjs";

/**
 * Checks that a script file declares one function at most, so that every function has a file of
 * its own. Every `.mjs` file under `scripts/` is checked, except the tests (`*.test.mjs`).
 *
 * @param   {string}   root - Absolute path of the repository root.
 * @returns {string[]} The failures found; empty when the rule holds.
 */
export function scriptFileFailures(root) {
  const failures = [];

  for (const file of filesUnder(join(root, "scripts"))) {
    if (!file.endsWith(".mjs") || file.endsWith(".test.mjs")) continue;

    const count = (
      readFileSync(file, "utf8").match(/^(?:export\s+)?(?:async\s+)?function\b/gm) ?? []
    ).length;

    if (count > 1) {
      const where = relative(root, file).split(sep).join("/");

      failures.push(`${where}: ${count} functions in one file; a function has a file of its own`);
    }
  }

  return failures;
}
