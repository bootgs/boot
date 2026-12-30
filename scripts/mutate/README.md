# mutate

Runs mutation testing with [Stryker](https://stryker-mutator.io/) on the lines of `src/` that the branch changed
and lists the mutants that no test failed on.

```bash
pnpm run test:mutation                    # lines changed since the merge base with main
pnpm run test:mutation --base develop     # lines changed since the merge base with another branch
pnpm run test:mutation src/service/PathMatcher.ts   # whole files
pnpm run test:mutation --all              # every file of src/, slow
```

The full report is `reports/mutation/index.html`; the settings are in `stryker.config.mjs`. A run takes a minute
or more, so it is not part of `pnpm run check` and fails nothing.
