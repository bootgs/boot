# Scripts

Maintenance scripts of the repository. Each script lives in its own folder with a short `README.md` that says
what it does and how to run it; `pnpm run check:structure` enforces this.

| Script                                                             | Purpose                                            | Run by                          |
| :----------------------------------------------------------------- | :------------------------------------------------- | :------------------------------ |
| [`check-commit-message`](check-commit-message/README.md)           | Commit messages follow Conventional Commits        | `commit-msg` hook, CI           |
| [`check-doc-links`](check-doc-links/README.md)                     | Relative links in Markdown files resolve           | `pnpm run docs:check-links`, CI |
| [`check-readme-translations`](check-readme-translations/README.md) | README translations are in sync with `README.md`   | `pnpm run docs:check-i18n`, CI  |
| [`check-structure`](check-structure/README.md)                     | Test file names and the layout of this folder      | `pnpm run check:structure`, CI  |
| [`fix-esm-specifiers`](fix-esm-specifiers/README.md)               | Makes the compiled imports loadable by Node.js ESM | `pnpm run build`                |
| [`pre-commit`](pre-commit/README.md)                               | Type check, lint and format before a commit        | `pre-commit` hook               |
| [`pre-push`](pre-push/README.md)                                   | The same plus the test suite before a push         | `pre-push` hook                 |
