/**
 * Stryker configuration for `pnpm run test:mutation`.
 *
 * `scripts/mutate/main.mjs` passes the files and lines to mutate with `--mutate`; the `mutate`
 * list below is what `--all` uses.
 *
 * @see https://stryker-mutator.io/docs/stryker-js/configuration/
 * @type {import("@stryker-mutator/core").PartialStrykerOptions}
 */
export default {
  testRunner: "vitest",
  plugins: ["@stryker-mutator/vitest-runner"],
  mutate: ["src/**/*.ts", "!src/**/*.d.ts", "!src/**/index.ts"],
  reporters: ["clear-text", "progress", "html", "json"],
  htmlReporter: { fileName: "reports/mutation/index.html" },
  jsonReporter: { fileName: "reports/mutation/mutation.json" },
  // Survived mutants and the score table only; the per-test list is in the HTML report.
  clearTextReporter: { allowEmojis: false, reportTests: false },
  // A sandbox left behind would be picked up by Vitest, ESLint and Prettier as project files.
  cleanTempDir: "always",
  // The score is a report, not a gate: no threshold fails the run.
  thresholds: { high: 80, low: 60, break: null }
};
