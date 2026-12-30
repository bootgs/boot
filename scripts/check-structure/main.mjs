#!/usr/bin/env node
/**
 * Checks repository layout rules that no other tool covers.
 *
 * - Every `.ts` file under `test/unit/` ends with `.unit.test.ts`, and every `.ts` file under
 *   `test/integration/` ends with `.integration.test.ts`, so `pnpm run test:unit` and
 *   `pnpm run test:integration` run what their names say.
 * - Every entry of `scripts/` except its `README.md` is a folder that holds a `README.md` and at
 *   least one other file.
 * - The only `.mjs` files directly in a script folder are `main.mjs` and `*.config.mjs`; the rest is
 *   in subfolders such as `utils/`.
 * - Every `.mjs` file under `scripts/` except a test (`*.test.mjs`) declares one function at most.
 * - A relative import in a script resolves inside the folder of that script: a script uses no code
 *   of another script or of the project.
 * - `scripts/README.md` links the `README.md` of every script folder.
 * - A `.mjs` file in a subfolder of a script that declares a function has a `<function>.test.mjs`
 *   file next to it.
 * - Every protocol in `docs/protocols/` starts with a YAML header that has `name`, `description` and
 *   `trigger` and no unknown field, has a `#` heading equal to `name`, holds at least one `- [ ]`
 *   item, and is linked from `docs/protocols/README.md`.
 *
 * Usage: pnpm run check:structure
 */
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { protocolFailures } from "./rules/protocolFailures.mjs";
import { scriptFileFailures } from "./rules/scriptFileFailures.mjs";
import { scriptIndexFailures } from "./rules/scriptIndexFailures.mjs";
import { scriptTestFailures } from "./rules/scriptTestFailures.mjs";
import { scriptImportFailures } from "./rules/scriptImportFailures.mjs";
import { scriptFolderFailures } from "./rules/scriptFolderFailures.mjs";
import { testNameFailures } from "./rules/testNameFailures.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

/**
 * Runs the script.
 *
 * @returns {number} The exit code.
 */
function main() {
  const failures = [
    ...testNameFailures(ROOT),
    ...scriptFolderFailures(ROOT),
    ...scriptFileFailures(ROOT),
    ...scriptImportFailures(ROOT),
    ...scriptIndexFailures(ROOT),
    ...scriptTestFailures(ROOT),
    ...protocolFailures(ROOT)
  ];

  if (failures.length > 0) {
    console.error("Structure check failed:");
    for (const failure of failures) console.error(`  - ${failure}`);

    return 1;
  }

  console.log("Structure OK.");

  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
