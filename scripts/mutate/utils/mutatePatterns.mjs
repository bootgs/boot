/**
 * Builds the patterns for Stryker's `--mutate` option.
 *
 * @param   {Map<string, Array<[number, number]>>} ranges - Changed line ranges, by file.
 * @param   {string[]} wholeFiles - Files to mutate from the first line to the last.
 * @returns {string[]} Patterns such as `src/a.ts:3-7` and `src/b.ts`.
 */
export function mutatePatterns(ranges, wholeFiles) {
  const whole = new Set(wholeFiles);
  const patterns = [...whole];

  for (const [file, list] of ranges) {
    if (whole.has(file)) continue;

    for (const [from, to] of list) patterns.push(`${file}:${from}-${to}`);
  }

  return patterns;
}
