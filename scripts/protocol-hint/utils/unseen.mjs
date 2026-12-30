import { existsSync, readFileSync, writeFileSync } from "node:fs";

/**
 * Tells which names a state file does not hold yet, and adds them to it.
 *
 * The state file is a JSON list of the names seen so far. A file that is missing or cannot be read
 * counts as empty.
 *
 * @param   {string}   stateFile - Absolute path of the state file.
 * @param   {string[]} names - The names to look up.
 * @returns {string[]} The names that were not in the file, in the given order.
 */
export function unseen(stateFile, names) {
  let seen = [];

  try {
    if (existsSync(stateFile)) seen = JSON.parse(readFileSync(stateFile, "utf8"));
  } catch {
    seen = [];
  }

  if (!Array.isArray(seen)) seen = [];

  const fresh = [...new Set(names)].filter((name) => !seen.includes(name));

  if (fresh.length > 0) writeFileSync(stateFile, JSON.stringify([...seen, ...fresh]));

  return fresh;
}
