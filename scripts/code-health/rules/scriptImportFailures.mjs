import { readFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { filesUnder } from "../utils/filesUnder.mjs";

/**
 * Matches a relative specifier of an import that starts a line: a static import or re-export, the
 * last line of a multi-line import, or a dynamic import with no quote before it on the line. Text
 * inside a string, such as a fixture of a test, does not match. Group 2 is the specifier.
 */
const IMPORT =
  /^(?:\s*(?:import|export)\b[^"'\n]*?|\s*\}\s*from\s*|[^"'`\n]*\bimport\s*\(\s*)(["'])(\.{1,2}\/[^"']*)\1/gm;

/**
 * Checks that a script is self-contained: a relative import in a `.mjs` file under
 * `scripts/<name>/` resolves to a file inside `scripts/<name>/`, not to another script and not to
 * the code of the project. Imports of Node.js modules and of packages are not checked here.
 *
 * @param   {string}   root - Absolute path of the repository root.
 * @returns {string[]} The failures found; empty when the rule holds.
 */
export function scriptImportFailures(root) {
  const failures = [];
  const scripts = join(root, "scripts");

  for (const file of filesUnder(scripts)) {
    if (!file.endsWith(".mjs")) continue;

    const [folder, ...rest] = relative(scripts, file).split(sep);

    if (rest.length === 0) continue;

    const home = join(scripts, folder) + sep;
    const text = readFileSync(file, "utf8");

    for (const match of text.matchAll(IMPORT)) {
      if (!resolve(dirname(file), match[2]).startsWith(home)) {
        const where = relative(root, file).split(sep).join("/");

        failures.push(
          `${where}: import of ${match[2]} leaves scripts/${folder}/; a script is self-contained`
        );
      }
    }
  }

  return failures;
}
