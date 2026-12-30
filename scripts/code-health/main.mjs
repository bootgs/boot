#!/usr/bin/env node
/**
 * Checks the rules of the repository that no other tool covers. Every rule has an id, lives in
 * `rules/` and is listed in `constants/rules.mjs`:
 *
 * - `test-names`: every `.ts` file under `test/unit/` ends with `.unit.test.ts`, and every `.ts`
 *   file under `test/integration/` ends with `.integration.test.ts`, so `pnpm run test:unit` and
 *   `pnpm run test:integration` run what their names say.
 * - `script-folders`: every entry of `scripts/` except its `README.md` and `REVIEW.md` is a folder that holds a
 *   `README.md` and at least one other file; the only `.mjs` files directly in it are `main.mjs`
 *   and `*.config.mjs`.
 * - `script-files`: a `.mjs` file under `scripts/` except a test declares one function at most.
 * - `script-imports`: a relative import in a script resolves inside the folder of that script.
 * - `script-index`: `scripts/README.md` links the `README.md` of every script folder.
 * - `script-tests`: a `.mjs` file in a subfolder of a script that declares a function has a
 *   `<function>.test.mjs` file next to it.
 * - `protocols`: every protocol in `docs/protocols/` starts with a YAML header that has `name`,
 *   `description` and `trigger` and no unknown field, has a `#` heading equal to `name`, holds at
 *   least one `- [ ]` item, and is linked from `docs/protocols/README.md`.
 *
 * Usage:
 *   pnpm run code-health                       every rule
 *   pnpm run code-health --rule=<id> [...]     the given rules only
 *   pnpm run code-health --list                the ids of the rules
 */
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { RULES } from "./constants/rules.mjs";
import { selectRules } from "./utils/selectRules.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

/**
 * Runs the script.
 *
 * @returns {number} The exit code: 0 when every rule holds, 1 on a failure, 2 on a bad argument.
 */
function main() {
  let rules;
  let list;

  try {
    const { values } = parseArgs({
      options: { rule: { type: "string", multiple: true }, list: { type: "boolean" } }
    });

    list = values.list;
    rules = selectRules(RULES, values.rule ?? []);
  } catch (error) {
    console.error(`code-health: ${error.message}`);

    return 2;
  }

  if (list) {
    for (const rule of RULES) console.log(`${rule.id}: ${rule.summary}`);

    return 0;
  }

  const failures = rules.flatMap((rule) =>
    rule.check(ROOT).map((failure) => `[${rule.id}] ${failure}`)
  );

  if (failures.length > 0) {
    console.error("Code health check failed:");
    for (const failure of failures) console.error(`  - ${failure}`);

    return 1;
  }

  console.log(`Code health OK: ${rules.map((rule) => rule.id).join(", ")}.`);

  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
