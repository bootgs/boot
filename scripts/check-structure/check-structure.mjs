#!/usr/bin/env node
/**
 * Checks repository layout rules that no other tool covers.
 *
 * - Every `.ts` file under `test/unit/` ends with `.unit.test.ts`, and every `.ts` file under
 *   `test/integration/` ends with `.integration.test.ts`, so `pnpm run test:unit` and
 *   `pnpm run test:integration` run what their names say.
 * - Every entry of `scripts/` except its `README.md` is a folder that holds a `README.md` and at
 *   least one other file.
 * - Every protocol in `docs/protocols/` starts with a YAML header that has `name`, `description` and
 *   `trigger` and no unknown field, has a `#` heading equal to `name`, holds at least one `- [ ]`
 *   item, and is linked from `docs/protocols/README.md`.
 *
 * Usage: pnpm run check:structure
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

/**
 * Lists every file under a directory, recursively.
 *
 * @param   {string}   dir - Absolute path of the directory.
 * @returns {string[]} Absolute paths of the files.
 */
function filesUnder(dir) {
  if (!existsSync(dir)) return [];

  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);

    return statSync(path).isDirectory() ? filesUnder(path) : [path];
  });
}

const failures = [];

for (const [folder, suffix] of [
  ["test/unit", ".unit.test.ts"],
  ["test/integration", ".integration.test.ts"]
]) {
  for (const file of filesUnder(join(ROOT, folder))) {
    if (file.endsWith(".ts") && !file.endsWith(suffix)) {
      failures.push(`${relative(ROOT, file)}: a file under ${folder}/ must end with ${suffix}`);
    }
  }
}

const scripts = join(ROOT, "scripts");

for (const name of readdirSync(scripts)) {
  if (name === "README.md" || name.startsWith(".")) continue;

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
}

const protocols = join(ROOT, "docs", "protocols");
const protocolIndex = readFileSync(join(protocols, "README.md"), "utf8");
const REQUIRED_FIELDS = ["name", "description", "trigger"];
const KNOWN_FIELDS = [...REQUIRED_FIELDS, "paths", "enforced-by"];

for (const name of readdirSync(protocols)) {
  if (name === "README.md" || !name.endsWith(".md")) continue;

  const where = `docs/protocols/${name}`;
  const text = readFileSync(join(protocols, name), "utf8");
  const header = /^---\n([\s\S]*?)\n---\n/.exec(text);

  if (!header) {
    failures.push(`${where}: the YAML header between two --- lines is missing`);
    continue;
  }

  const fields = new Map();

  for (const line of header[1].split("\n")) {
    const field = /^([a-z-]+):\s*(.*)$/.exec(line);

    if (field) fields.set(field[1], field[2].trim());
  }

  for (const field of REQUIRED_FIELDS) {
    if (!fields.get(field))
      failures.push(`${where}: the header field "${field}" is missing or empty`);
  }

  for (const field of fields.keys()) {
    if (!KNOWN_FIELDS.includes(field)) failures.push(`${where}: unknown header field "${field}"`);
  }

  const body = text.slice(header[0].length);
  const heading = /^# (.+)$/m.exec(body);

  if (!heading || heading[1].trim() !== fields.get("name")) {
    failures.push(`${where}: the # heading must be equal to the header field "name"`);
  }

  if (!/^- \[ \] \S/m.test(body)) failures.push(`${where}: no "- [ ]" checklist item`);
  if (!protocolIndex.includes(`](${name})`))
    failures.push(`${where}: not linked from docs/protocols/README.md`);
}

if (failures.length > 0) {
  console.error("Structure check failed:");
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log("Structure OK.");
