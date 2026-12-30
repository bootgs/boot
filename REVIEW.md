# Review rules

What a review flags that no tool checks. For a changed file, every `REVIEW.md` from the root down to its folder
applies. Do not repeat the findings of `pnpm run check`.

- Flag a change that does more than one thing.
- Flag new behaviour without a test that fails when the behaviour is removed.
- Flag a check that is removed or narrowed, and a new exception (`knip.jsonc`, ESLint ignores, `eslint-disable`,
  `overrides` in `pnpm-workspace.yaml`) without a reason why the cause cannot be fixed. Do not flag a removed
  exception.
- Flag a new package that a few lines of our own code would replace.
- Do not flag version bumps that Dependabot opens, unless a major version changes behaviour that the code uses.
