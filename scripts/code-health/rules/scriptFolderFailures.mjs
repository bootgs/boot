import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * Checks that every entry of `scripts/` except its `README.md` and `REVIEW.md` is a folder with a
 * `README.md` and a script, and that the only `.mjs` files directly in such a folder are `main.mjs`
 * and `*.config.mjs`.
 *
 * @param   {string}   root - Absolute path of the repository root.
 * @returns {string[]} The failures found; empty when the rule holds.
 */
export function scriptFolderFailures(root) {
  const failures = [];

  const scripts = join(root, "scripts");

  if (!existsSync(scripts)) return failures;

  for (const name of readdirSync(scripts)) {
    if (name === "README.md" || name === "REVIEW.md" || name.startsWith(".")) continue;

    const path = join(scripts, name);

    if (!statSync(path).isDirectory()) {
      failures.push(`scripts/${name}: a script lives in its own folder, scripts/<name>/`);
      continue;
    }

    const entries = readdirSync(path);

    if (!entries.includes("README.md")) failures.push(`scripts/${name}/: README.md is missing`);
    if (entries.filter((entry) => entry !== "README.md").length === 0) {
      failures.push(`scripts/${name}/: the folder holds no script`);
    }

    for (const entry of entries) {
      if (entry.endsWith(".mjs") && entry !== "main.mjs" && !entry.endsWith(".config.mjs")) {
        failures.push(
          `scripts/${name}/${entry}: the entry file is main.mjs; other code goes into a subfolder such as utils/`
        );
      }
    }
  }

  return failures;
}
