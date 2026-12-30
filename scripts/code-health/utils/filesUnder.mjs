import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * Lists every file under a directory, recursively.
 *
 * @param   {string}   dir - Absolute path of the directory.
 * @returns {string[]} Absolute paths of the files.
 */
export function filesUnder(dir) {
  if (!existsSync(dir)) return [];

  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);

    return statSync(path).isDirectory() ? filesUnder(path) : [path];
  });
}
