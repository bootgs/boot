# Scripts

Maintenance scripts of the repository. Each script lives in its own folder with a short `README.md` that says
what it does and how to run it; `pnpm run code-health` enforces this. A Node.js script is laid out like a small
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

A script imports nothing from another script or from the code of the project. `pnpm run test:scripts` runs the
tests.

| Script                                                             | Purpose                                                              | Run by                          |
| :----------------------------------------------------------------- | :------------------------------------------------------------------- | :------------------------------ |
| [`check-commit-message`](check-commit-message/README.md)           | Commit messages follow Conventional Commits                          | `commit-msg` hook, CI           |
| [`check-doc-links`](check-doc-links/README.md)                     | Links, paths and script names in Markdown resolve                    | `pnpm run docs:check-links`, CI |
| [`check-readme-translations`](check-readme-translations/README.md) | README translations are in sync with `README.md`                     | `pnpm run docs:check-i18n`, CI  |
| [`code-health`](code-health/README.md)                             | Rules that no other tool covers, each with an id                     | `pnpm run code-health`, CI      |
| [`mutate`](mutate/README.md)                                       | Mutation testing of the changed lines of `src/`                      | `pnpm run test:mutation`        |
| [`fix-esm-specifiers`](fix-esm-specifiers/README.md)               | Makes the compiled imports loadable by Node.js ESM                   | `pnpm run build`                |
| [`protocol-hint`](protocol-hint/README.md)                         | Shows an assistant the protocols of a file and of a command          | Claude Code hook                |
| [`stop-check`](stop-check/README.md)                               | Runs the checks of the changed files when an assistant finishes      | Claude Code hook                |
| [`start-task`](start-task/README.md)                               | Makes the branch of an issue and moves the issue on the board        | `pnpm run task:start`           |
| [`pull-request-task`](pull-request-task/README.md)                 | A pull request names an open issue; a merge into `develop` closes it | CI                              |
