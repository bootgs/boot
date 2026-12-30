import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const REQUIRED_FIELDS = ["name", "description", "trigger"];
const KNOWN_FIELDS = [...REQUIRED_FIELDS, "paths", "commands", "enforced-by"];

/**
 * Checks the header, the heading, the checklist and the index row of every protocol.
 *
 * @param   {string}   root - Absolute path of the repository root.
 * @returns {string[]} The failures found; empty when the rule holds.
 */
export function protocolFailures(root) {
  const failures = [];

  const protocols = join(root, "docs", "protocols");

  if (!existsSync(protocols)) return failures;

  const indexPath = join(protocols, "README.md");
  const protocolIndex = existsSync(indexPath) ? readFileSync(indexPath, "utf8") : "";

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

  return failures;
}
