import { existsSync, readFileSync, writeFileSync } from "node:fs";

/**
 * Counts one more time that the hook held the assistant, and keeps the count in a state file.
 *
 * A file that is missing, cannot be read or holds no whole number from 0 up counts as 0.
 *
 * @param   {string} stateFile - Absolute path of the state file.
 * @returns {number} How many times the hook has held the assistant, this time included.
 */
export function countHold(stateFile) {
  let held = 0;

  try {
    if (existsSync(stateFile)) held = Number(readFileSync(stateFile, "utf8").trim());
  } catch {
    held = 0;
  }

  if (!Number.isInteger(held) || held < 0) held = 0;

  writeFileSync(stateFile, String(held + 1));

  return held + 1;
}
