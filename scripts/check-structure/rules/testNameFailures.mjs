import { join, relative } from "node:path";
import { filesUnder } from "../utils/filesUnder.mjs";

/**
 * Checks the suffix of the test files under `test/unit/` and `test/integration/`.
 *
 * @param   {string}   root - Absolute path of the repository root.
 * @returns {string[]} The failures found; empty when the rule holds.
 */
export function testNameFailures(root) {
  const failures = [];

  for (const [folder, suffix] of [
    ["test/unit", ".unit.test.ts"],
    ["test/integration", ".integration.test.ts"]
  ]) {
    for (const file of filesUnder(join(root, folder))) {
      if (file.endsWith(".ts") && !file.endsWith(suffix)) {
        failures.push(`${relative(root, file)}: a file under ${folder}/ must end with ${suffix}`);
      }
    }
  }

  return failures;
}
