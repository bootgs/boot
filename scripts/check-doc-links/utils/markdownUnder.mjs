import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * Folders and files that are generated, vendored or written by a release tool.
 */
const IGNORED = new Set([
  ".git",
  "node_modules",
  "dist",
  "coverage",
  "reports",
  ".stryker-tmp",
  "LICENSES",
  "CHANGELOG.md"
]);

/**
 * Lists the Markdown files under a directory, recursively.
 *
 * @param   {string}   dir - Absolute path of the directory.
 * @returns {string[]} Absolute paths of the Markdown files.
 */
export function markdownUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (IGNORED.has(name)) return [];

    const path = join(dir, name);

    if (statSync(path).isDirectory()) return markdownUnder(path);

    return name.endsWith(".md") ? [path] : [];
  });
}
