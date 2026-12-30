import { isMutable } from "./isMutable.mjs";

/**
 * Reads the line ranges that a unified diff adds or changes, for each mutable file.
 *
 * Only the `+++ b/<path>` lines and the `@@ -a,b +c,d @@` hunk headers are read, so the diff may
 * have any number of context lines; with `-U0` a range is exactly the changed lines. A hunk that
 * only deletes lines (`+c,0`) gives no range.
 *
 * @param   {string} diff - Output of `git diff`.
 * @returns {Map<string, Array<[number, number]>>} First and last line of each range, by file.
 */
export function changedRanges(diff) {
  const ranges = new Map();
  let file = null;

  for (const line of diff.split("\n")) {
    if (line.startsWith("+++ ")) {
      const path = line.slice(4).trim();

      file = path.startsWith("b/") && isMutable(path.slice(2)) ? path.slice(2) : null;
      continue;
    }

    const hunk = /^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/.exec(line);

    if (!file || !hunk) continue;

    const start = Number(hunk[1]);
    const count = hunk[2] === undefined ? 1 : Number(hunk[2]);

    if (count === 0) continue;
    if (!ranges.has(file)) ranges.set(file, []);

    ranges.get(file).push([start, start + count - 1]);
  }

  return ranges;
}
