/**
 * Writes the text that an assistant gets when the checks of the changed files fail.
 *
 * Empty lines are dropped. When the output is longer than the limit, its last lines are kept: the
 * summary of lefthook and the end of the failing command are there.
 *
 * @param   {string} output - Standard output and standard error of `lefthook run changed`.
 * @param   {number} limit - The largest number of output lines to keep.
 * @returns {string} The report: what failed, what to do, and the output.
 */
export function failureReport(output, limit) {
  const lines = output
    .split("\n")
    .map((line) => line.trimEnd())
    .filter((line) => line.trim() !== "");
  const kept = lines.slice(-limit);
  const dropped = lines.length - kept.length;

  return [
    "The checks of the changed files failed (lefthook run changed).",
    "Fix the cause, then finish. Do not change or skip a check to make it pass.",
    "Run `pnpm run check:changed` to see the result again.",
    "",
    ...(dropped > 0 ? [`... ${dropped} earlier lines left out ...`] : []),
    ...kept
  ].join("\n");
}
