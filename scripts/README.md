# Scripts

Maintenance scripts of the repository. Each script lives in its own folder with a short `README.md` that says
what it does and how to run it; `pnpm run check:structure` enforces this. A Node.js script is laid out like a small
project:

```text
scripts/<name>/
  README.md
  main.mjs                entry point, holds only main()
  <tool>.config.mjs       configuration of a tool the script runs, if any
  utils/                  one function for each file, named after the function
    <function>.mjs
    <function>.test.mjs   its tests
  constants/              values that several files share
```

A folder may group its functions under another name where that says more, as `rules/` does in `check-structure`.
A script is a small self-contained helper: it imports nothing from another script or from the code of the project,
so a helper that two scripts need is written in each of them. `pnpm run test:scripts` runs the tests.

| Script                                                             | Purpose                                             | Run by                          |
| :----------------------------------------------------------------- | :-------------------------------------------------- | :------------------------------ |
| [`check-commit-message`](check-commit-message/README.md)           | Commit messages follow Conventional Commits         | `commit-msg` hook, CI           |
| [`check-doc-links`](check-doc-links/README.md)                     | Links, paths and script names in Markdown resolve   | `pnpm run docs:check-links`, CI |
| [`check-readme-translations`](check-readme-translations/README.md) | README translations are in sync with `README.md`    | `pnpm run docs:check-i18n`, CI  |
| [`check-structure`](check-structure/README.md)                     | Test file names and the layout of this folder       | `pnpm run check:structure`, CI  |
| [`mutate`](mutate/README.md)                                       | Mutation testing of the changed lines of `src/`     | `pnpm run test:mutation`        |
| [`fix-esm-specifiers`](fix-esm-specifiers/README.md)               | Makes the compiled imports loadable by Node.js ESM  | `pnpm run build`                |
| [`protocol-hint`](protocol-hint/README.md)                         | Shows an assistant the protocols of a file it edits | Claude Code hook                |
| [`pre-commit`](pre-commit/README.md)                               | Type check, lint and format before a commit         | `pre-commit` hook               |
| [`pre-push`](pre-push/README.md)                                   | The same plus the test suite before a push          | `pre-push` hook                 |
