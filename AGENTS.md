# AGENTS.md

Minimal instructions for AI assistants in this repository. What tooling already checks (TypeScript, ESLint,
Prettier, Vitest, the CI workflows) is not repeated here: run the tools and rely on them.
[CONTRIBUTING.md](CONTRIBUTING.md) is the source of truth for everything else.

- Use pnpm, never npm or yarn; the version is pinned in `packageManager`. pnpm does not hoist transitive packages,
  so declare every package that `src`, `test`, `config` or `scripts` imports in `package.json`.
- Code in `src/` runs in the Google Apps Script runtime, not in Node.js. Do not use Node.js APIs there; tests mock
  Apps Script globals such as `ContentService`.
- Before you report a change as done, run `pnpm run type:check`, `pnpm run lint`, `pnpm run format` and the tests
  you touched with `pnpm exec vitest run <path>`. The full `pnpm test` takes about a minute; the pre-push hook
  runs it.
- Import repository code through the `src/...` alias; tests import the public API from `bootgs`. A file that uses
  decorators or reads metadata starts with `import "reflect-metadata";`.
- Unit tests mirror `src/` under `test/unit/<path>/<Name>/` as `<Name>.positive|negative|boundary.unit.test.ts`;
  integration tests use `<Name>.<kind>.integration.test.ts` under `test/integration/`.
- A new dependency needs a reason in the pull request, and a runtime dependency needs a licence from the CI
  allow-list ([Dependencies](CONTRIBUTING.md#dependencies)).
- `README.md` is the source for `docs/readme/README.<lang>.md`. Update the translations in the same change and run
  `pnpm run docs:check-i18n`.
- Branch from `develop` and open pull requests against it. Use Conventional Commits, because Release Please
  derives the changelog and the version from them; do not edit `CHANGELOG.md` or `version` in `package.json`.
- Sign off every commit (`git commit -s`) and add a `Co-Authored-By:` trailer naming the assistant
  ([Tools and AI Assistance](docs/tools-and-ai.md)). Commit, push or open a pull request only when the maintainer
  asks.
- **Licensing.** Do not reproduce code or text from other projects under a licence incompatible with Apache-2.0,
  including frameworks whose ideas this project borrows.
- **Security.** Do not describe a vulnerability in a public issue, pull request, commit or comment; reports go
  through the private channel in [SECURITY.md](SECURITY.md).
