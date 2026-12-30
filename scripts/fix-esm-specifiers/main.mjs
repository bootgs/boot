// SPDX-License-Identifier: Apache-2.0
/**
 * Rewrites extensionless relative import specifiers in the compiled output to fully specified ones,
 * so that `dist` can be loaded by Node.js ESM without a bundler:
 *
 * - `"./foo"` → `"./foo.js"` when `foo.js` (or `foo.d.ts` for declarations) exists;
 * - `"./bar"` → `"./bar/index.js"` when `bar` is a directory with an index file.
 *
 * Bundlers (Vite, Rollup, esbuild) accept both forms, so the Apps Script bundling is unaffected.
 *
 * Usage: `node scripts/fix-esm-specifiers/main.mjs [dir]` (default: `dist`).
 */

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { fullySpecify } from "./utils/fullySpecify.mjs";
import { listFiles } from "./utils/listFiles.mjs";

/**
 * Matches relative specifiers in static imports/exports, side-effect imports and dynamic imports.
 * Group 1 is the opening part, group 2 the quote, group 3 the specifier.
 */
const SPECIFIER = /(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(["'])(\.{1,2}\/[^"']*?)\2/g;

/**
 * Runs the script.
 *
 * @returns {number} The exit code.
 */
function main() {
  const root = resolve(process.argv[2] ?? "dist");

  if (!existsSync(root)) {
    console.error(`fix-esm-specifiers: ${root} does not exist`);

    return 1;
  }

  let changed = 0;
  const unresolved = [];

  for (const file of listFiles(root)) {
    const source = readFileSync(file, "utf8");
    const output = source
      .split("\n")
      .map((line) =>
        // Leave comment lines alone: JSDoc examples contain imports of files that do not exist.
        /^\s*(\*|\/\/|\/\*)/.test(line)
          ? line
          : line.replace(SPECIFIER, (match, head, quote, specifier) => {
              const next = fullySpecify(file, specifier);

              if (next === specifier && !/\.(m?js|cjs|json)$/.test(specifier)) {
                unresolved.push(`${file}: ${specifier}`);
              }

              return `${head}${quote}${next}${quote}`;
            })
      )
      .join("\n");

    if (output !== source) {
      writeFileSync(file, output);
      changed++;
    }
  }

  if (unresolved.length > 0) {
    console.error(
      `fix-esm-specifiers: unresolved relative specifiers:\n  ${unresolved.join("\n  ")}`
    );

    return 1;
  }

  console.log(`fix-esm-specifiers: updated ${changed} file(s) in ${root}`);

  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
