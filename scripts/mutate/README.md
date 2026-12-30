# mutate

Runs mutation testing with [Stryker](https://stryker-mutator.io/) on the lines of `src/` that the current branch
changed. Stryker changes the code in small ways (`===` to `!==`, a block to `{}`) and runs the tests against each
such mutant. A mutant that no test fails on has survived: the tests execute the line but do not assert what it
does, which a coverage report does not show.

```bash
pnpm run test:mutation                    # lines changed since the merge base with main
pnpm run test:mutation --base develop     # lines changed since the merge base with another branch
pnpm run test:mutation src/service/PathMatcher.ts   # whole files
pnpm run test:mutation --all              # every file of src/, slow
```

The changed lines include uncommitted changes and new files. Index files and declaration files are not mutated.
The survived mutants and the score are printed; the full report is `reports/mutation/index.html`, which Git
ignores. The settings are in `stryker.config.mjs`.

A run takes a minute or more for one file, so it is not part of `pnpm run check` or of CI, and the score fails
nothing. Run it before a pull request that changes logic in `src/`, and add an assertion for each survived mutant
that changes behaviour.
