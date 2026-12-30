import { existsSync, readFileSync } from "node:fs";
import type { Linter } from "eslint";

/**
 * Skills installed from other repositories, as `skills-lock.json` lists them. Their files are copies
 * that are not edited here, so they are not linted here.
 */
const installedSkills: string[] = existsSync("skills-lock.json")
  ? Object.keys(JSON.parse(readFileSync("skills-lock.json", "utf8")).skills ?? {})
  : [];

/**
 * Common ESLint ignore paths.
 *
 * @see https://eslint.org/docs/latest/use/configure/ignore
 */
const config: Linter.Config = {
  ignores: [
    "dist/*",
    // Mutation testing (Stryker): sandbox and reports of `pnpm run test:mutation`.
    ".stryker-tmp/*",
    "reports/*",
    "pnpm-lock.yaml",
    "tsconfig*.json",
    "src/**/*.js",
    // Triggers catastrophic backtracking in @eslint/markdown's GFM table
    // tokenizer (many adjacent short `code` spans in a table cell).
    "docs/comparison.md",
    ...installedSkills.map((name: string): string => `.agents/skills/${name}/**`)
  ]
};

export default config;
