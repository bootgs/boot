#!/usr/bin/env node
/**
 * Checks that the Markdown files of the repository refer to things that exist.
 *
 * Links. It reads every `.md` file outside the ignored folders, takes the targets of Markdown links
 * and images (`[text](target)`), and resolves each relative target from the folder of the file that
 * holds it. External links (`https:`, `mailto:`, ...) and same-page anchors (`#section`) are not
 * checked, and a `#fragment` after a path is dropped. Fenced code blocks and inline code are skipped,
 * so link syntax shown as an example is not checked.
 *
 * Names. Documents name files and commands in code instead of linking them, and such a name goes
 * stale without a broken link. Two kinds of names are checked:
 *
 * - a repository path in inline code that starts with a top-level folder of the repository, for
 *   example `src/service` or `.github/workflows/ci.yml`. A path with a placeholder or a pattern
 *   (`<name>`, `*`, `...`, `{a,b}`) is skipped;
 * - a package script after `pnpm run`, in inline code or in a code block: it must be a key of
 *   `scripts` in `package.json`.
 *
 * `README.md`, its translations and the user guide describe a project that uses the library, so
 * their paths and scripts are not names of this repository and are not checked.
 *
 * Usage: pnpm run docs:check-links
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { brokenLinksOf } from "./utils/brokenLinksOf.mjs";
import { isInstalledSkill } from "./utils/isInstalledSkill.mjs";
import { isUserDoc } from "./utils/isUserDoc.mjs";
import { markdownUnder } from "./utils/markdownUnder.mjs";
import { missingPathsOf } from "./utils/missingPathsOf.mjs";
import { unknownScriptsOf } from "./utils/unknownScriptsOf.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

/**
 * Runs the script.
 *
 * @returns {number} The exit code.
 */
function main() {
  const scripts = Object.keys(
    JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).scripts ?? {}
  );
  const lock = join(ROOT, "skills-lock.json");
  const installed = existsSync(lock)
    ? Object.keys(JSON.parse(readFileSync(lock, "utf8")).skills ?? {})
    : [];
  const failures = [];

  for (const file of markdownUnder(ROOT)) {
    const where = relative(ROOT, file);

    if (isInstalledSkill(where, installed)) continue;

    const text = readFileSync(file, "utf8");

    for (const target of brokenLinksOf(text, dirname(file))) {
      failures.push(`${where}: link target ${target} does not exist`);
    }

    if (isUserDoc(where)) continue;

    for (const path of missingPathsOf(text, ROOT)) {
      failures.push(`${where}: path \`${path}\` does not exist`);
    }

    for (const name of unknownScriptsOf(text, scripts)) {
      failures.push(`${where}: \`pnpm run ${name}\` is not a script of package.json`);
    }
  }

  if (failures.length > 0) {
    console.error("Documentation check failed:");
    for (const failure of failures) console.error(`  - ${failure}`);

    return 1;
  }

  console.log("Documentation links and names OK.");

  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
