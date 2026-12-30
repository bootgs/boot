# Review rules

What a reviewer, human or AI, flags in a change to this repository and what it leaves alone. For a changed file,
every `REVIEW.md` from the repository root down to the folder of the file applies; the nearest one wins.

A rule that a tool checks is not here: lint, formatting, types, `code-health`, the documentation checks and the
tests run in `pnpm run check` and in CI. Do not repeat their findings.

## Every change

- Flag a change that does more than one thing: an unrelated fix, a rename or a reformat next to a change of
  behaviour. Ask for a separate change.
- Flag new or changed behaviour without a test that fails when the behaviour is removed. A test that only runs the
  code and asserts nothing about its result does not count; `pnpm run test:mutation` shows such tests.
- Flag code or text that looks copied from a project under a licence incompatible with Apache-2.0, including a
  framework whose ideas this project borrows.
- Flag a description of a vulnerability, of an attack or of a way to exploit one in a commit, a comment, a test
  name or a document. It belongs in a private report ([SECURITY.md](SECURITY.md)).
- Flag an edit of `CHANGELOG.md` or of `version` in `package.json`: Release Please writes them.

## Checks and their exceptions

Applies to: `lefthook.yml`, `knip.jsonc`, `eslint.config.js`, `config/eslint/`, `scripts/code-health/`,
`.github/workflows/`, `pnpm-workspace.yaml`.

- Flag a check that is removed, narrowed or made optional, and a new entry in a list of exceptions (`ignoreIssues`
  and `ignoreDependencies` in `knip.jsonc`, the ESLint ignores, an `eslint-disable` comment, `overrides` in
  `pnpm-workspace.yaml`) when the change does not say why the cause cannot be fixed instead.
- Do not flag the removal of an exception.

## Dependencies

Applies to: `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`.

- Flag a new package that a few lines of our own code would replace, and a new runtime dependency without a
  reason in the pull request.
- Do not flag version bumps that Dependabot opens, unless a major version changes behaviour that the code uses.
