import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * Top-level folders whose paths are checked when a document names them in inline code.
 */
const PATH_ROOTS = ["src", "test", "scripts", "docs", "config", ".github", ".claude", ".agents"];

/**
 * Lists the repository paths named in inline code that do not exist.
 *
 * @param   {string}   text - The Markdown text.
 * @param   {string}   root - Absolute path of the repository root.
 * @returns {string[]} The missing paths, as written.
 */
export function missingPathsOf(text, root) {
  const prose = text.replace(/^(```|~~~)[\s\S]*?^\1.*$/gm, "");
  const missing = [];

  for (const match of prose.matchAll(/`([^`\n]+)`/g)) {
    const name = match[1];

    if (!PATH_ROOTS.some((folder) => name.startsWith(`${folder}/`))) continue;
    if (/[\s<>*{}]|\.\.\./.test(name)) continue;

    if (!existsSync(join(root, name.split("#")[0]))) missing.push(name);
  }

  return missing;
}
