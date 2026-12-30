# Agent Instructions

Instructions for AI coding assistants working in this repository. Human contributors: see
[CONTRIBUTING.md](CONTRIBUTING.md), which is the source of truth; this file only adds what an assistant needs to
start working.

## Project

Boot.gs (`bootgs` on npm) is a decorator-based framework for Google Apps Script projects, written in TypeScript:
controllers, routing, dependency injection, pipes and guards on top of `doGet`/`doPost` and Apps Script events. The
library runs in the Apps Script runtime, not in Node.js; Node.js is used only to build, lint and test it. Code in
`src/` therefore must not use Node.js APIs, and Apps Script globals (`ContentService`, `HtmlService`, ...) are
mocked in tests.

## Commands

The package manager is pnpm; its version is pinned in `packageManager` in `package.json`.

```bash
pnpm install --frozen-lockfile   # install exactly what pnpm-lock.yaml says
pnpm run type:check              # tsc -b --noEmit over both TypeScript projects
pnpm run lint                    # ESLint: TypeScript, JSON and Markdown
pnpm run format                  # Prettier check (format:fix writes)
pnpm test                        # all tests (about a minute)
pnpm exec vitest run <path>      # one test file
pnpm run build                   # emit dist/
pnpm run docs:check-i18n         # README translations are in sync
```

Run `type:check`, `lint`, `format` and the tests you touched before you say a change is done. CI runs all of them,
plus `pnpm audit --prod --audit-level=high` and a licence allow-list for runtime dependencies.

## Layout

- `src/controller/` — application classes (`BootApplication`, `AsyncBootApplication`) and all public decorators
  under `decorators/`.
- `src/service/` — routing and request handling: `Router`, `RouterExplorer`, `Resolver`, `RequestFactory`,
  `ResponseBuilder`, `EventDispatcher`, `PathMatcher`.
- `src/repository/` — metadata storage and decorator factories (`createHttpDecorator`, `createParamDecorator`, ...).
- `src/domain/` — `constants`, `entities`, `enums`, `types`.
- `src/exceptions/`, `src/shared/utils/` — exceptions and internal helpers.
- `test/unit/` mirrors `src/`; one folder per unit with `<Name>.positive|negative|boundary.unit.test.ts`.
  `test/integration/` uses `<Name>.<kind>.integration.test.ts`.
- `config/` — ESLint, TypeScript and Vite configuration; `docs/` — guides and README translations.

## Conventions

- Imports inside the repository use the `src/...` alias (`import { Router } from "src/service"`); tests import the
  public API from `bootgs`.
- A file that uses decorators or reads metadata starts with `import "reflect-metadata";`, tests included.
- Public API carries JSDoc; ESLint checks it.
- Every package imported in `src`, `test`, `config` or `scripts` is declared in `package.json`: pnpm does not hoist
  transitive packages. A new dependency needs a reason, and a runtime dependency needs a licence from the CI
  allow-list (see [CONTRIBUTING.md](CONTRIBUTING.md#dependencies)).
- `README.md` is the source for `docs/readme/README.<lang>.md`. When you change it, update the translations in the
  same change and run `pnpm run docs:check-i18n`.
- Documentation, code comments and commit messages are in English.

## Commits and pull requests

- Branch from `develop` and open pull requests against `develop`; `main` only receives release merges.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/); Release Please builds the
  changelog and the version from them, so `feat`, `fix` and `!` must mean what they say.
- Sign off every commit (`git commit -s`): CI rejects a pull request with a commit that has no matching
  `Signed-off-by` trailer.
- AI-assisted commits carry a `Co-Authored-By:` trailer naming the assistant
  ([Tools and AI Assistance](docs/tools-and-ai.md)).
- `CHANGELOG.md` and the `version` in `package.json` are written by Release Please; do not edit them by hand.
- Commit, push or open a pull request only when the maintainer asks for it.
