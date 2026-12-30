import { existsSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { filesUnder } from "../utils/filesUnder.mjs";

/**
 * Checks that a function of a script has tests: a `.mjs` file in a subfolder of `scripts/<name>/`
 * that declares a function has a `<function>.test.mjs` file next to it. The files directly in the
 * script folder (`main.mjs`, `*.config.mjs`) and the files without a function are not checked.
 *
 * @param   {string}   root - Absolute path of the repository root.
 * @returns {string[]} The failures found; empty when the rule holds.
 */
export function scriptTestFailures(root) {
  const failures = [];
  const scripts = join(root, "scripts");

  for (const file of filesUnder(scripts)) {
    if (!file.endsWith(".mjs") || file.endsWith(".test.mjs")) continue;
    if (relative(scripts, file).split(sep).length < 3) continue;
    if (!/^(?:export\s+)?(?:async\s+)?function\b/m.test(readFileSync(file, "utf8"))) continue;

    const test = file.replace(/\.mjs$/, ".test.mjs");

    if (!existsSync(test)) {
      const where = relative(root, file).split(sep).join("/");

      failures.push(`${where}: no tests; add ${relative(root, test).split(sep).join("/")}`);
    }
  }

  return failures;
}
