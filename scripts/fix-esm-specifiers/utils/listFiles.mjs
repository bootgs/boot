// SPDX-License-Identifier: Apache-2.0
import { readdirSync } from "node:fs";
import { join } from "node:path";

/**
 * Lists all `.js` and `.d.ts` files below a directory.
 *
 * @param {string} dir Directory to scan.
 * @returns {string[]} Absolute file paths.
 */
export function listFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);

    if (entry.isDirectory()) return listFiles(path);

    return /\.(js|d\.ts)$/.test(entry.name) ? [path] : [];
  });
}
