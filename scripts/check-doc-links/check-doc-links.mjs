#!/usr/bin/env node
/**
 * Checks that relative links in the repository's Markdown files point to files that exist.
 *
 * It reads every `.md` file outside the ignored folders, takes the targets of Markdown links and
 * images (`[text](target)`), and resolves each relative target from the folder of the file that
 * holds it. External links (`https:`, `mailto:`, ...) and same-page anchors (`#section`) are not
 * checked, and a `#fragment` after a path is dropped. Fenced code blocks and inline code are skipped,
 * so link syntax shown as an example is not checked.
 *
 * Usage: pnpm run docs:check-links
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

/**
 * Folders and files that are generated, vendored or written by a release tool.
 */
const IGNORED = new Set([".git", "node_modules", "dist", "coverage", "LICENSES", "CHANGELOG.md"]);

/**
 * Lists the Markdown files under a directory, recursively.
 *
 * @param   {string}   dir - Absolute path of the directory.
 * @returns {string[]} Absolute paths of the Markdown files.
 */
function markdownUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (IGNORED.has(name)) return [];

    const path = join(dir, name);

    if (statSync(path).isDirectory()) return markdownUnder(path);

    return name.endsWith(".md") ? [path] : [];
  });
}

/**
 * Lists the relative link targets of a Markdown text that do not resolve to a file.
 *
 * @param   {string}   file - Absolute path of the Markdown file.
 * @returns {string[]} The broken targets, as written.
 */
function brokenLinksOf(file) {
  const text = readFileSync(file, "utf8")
    .replace(/^(```|~~~)[\s\S]*?^\1.*$/gm, "")
    .replace(/`[^`\n]*`/g, "");
  const broken = [];

  for (const match of text.matchAll(/\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)) {
    const target = match[1];

    if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("#") || target.startsWith("/"))
      continue;

    const path = decodeURIComponent(target.split("#")[0].split("?")[0]);

    if (path && !existsSync(resolve(dirname(file), path))) broken.push(target);
  }

  return broken;
}

const failures = markdownUnder(ROOT).flatMap((file) =>
  brokenLinksOf(file).map((target) => `${relative(ROOT, file)}: ${target}`)
);

if (failures.length > 0) {
  console.error("Broken relative links:");
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log("Documentation links OK.");
