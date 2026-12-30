import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * Checks that `scripts/README.md` links the `README.md` of every script folder, so that the index
 * lists every script.
 *
 * @param   {string}   root - Absolute path of the repository root.
 * @returns {string[]} The failures found; empty when the rule holds.
 */
export function scriptIndexFailures(root) {
  const failures = [];
  const scripts = join(root, "scripts");

  if (!existsSync(scripts)) return failures;

  const indexPath = join(scripts, "README.md");
  const index = existsSync(indexPath) ? readFileSync(indexPath, "utf8") : "";

  for (const name of readdirSync(scripts)) {
    if (name.startsWith(".") || !statSync(join(scripts, name)).isDirectory()) continue;

    if (!index.includes(`](${name}/README.md)`)) {
      failures.push(`scripts/${name}/: no row in scripts/README.md that links ${name}/README.md`);
    }
  }

  return failures;
}
