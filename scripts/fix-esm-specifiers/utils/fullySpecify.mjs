// SPDX-License-Identifier: Apache-2.0
import { existsSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

/**
 * Returns the fully specified form of a relative specifier, or the specifier unchanged.
 *
 * @param {string} fromFile File that contains the specifier.
 * @param {string} specifier Relative specifier, e.g. `./controller`.
 * @returns {string} Fully specified specifier, e.g. `./controller/index.js`.
 */
export function fullySpecify(fromFile, specifier) {
  if (/\.(m?js|cjs|json)$/.test(specifier)) return specifier;

  const base = resolve(dirname(fromFile), specifier);
  const isDeclaration = fromFile.endsWith(".d.ts");
  const ext = isDeclaration ? ".d.ts" : ".js";

  if (existsSync(base + ext)) return `${specifier}.js`;

  if (existsSync(base) && statSync(base).isDirectory() && existsSync(join(base, `index${ext}`))) {
    return `${specifier.replace(/\/$/, "")}/index.js`;
  }

  return specifier;
}
