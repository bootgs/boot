# Contributing to Boot.gs

Great that you are here and you want to contribute to **Boot.gs**!

## Contents

<!-- TOC -->

- [Contributing to Boot.gs](#contributing-to-bootgs)
  - [Contents](#contents)
  - [Code of Conduct](#code-of-conduct)
  - [Directory Structure](#directory-structure)
  - [Development Setup](#development-setup)
    - [Requirements](#requirements)
      - [Node.js](#nodejs)
      - [pnpm](#pnpm)
    - [Actual Setup](#actual-setup)
  - [Development Cycle](#development-cycle)
    - [Basic Development Workflow](#basic-development-workflow)
    - [Commit Message Guidelines](#commit-message-guidelines)
    - [Developer Certificate of Origin](#developer-certificate-of-origin)
    - [Community PR Guidelines](#community-pr-guidelines)
      - [1. General Requirements](#1-general-requirements)
      - [2. PR Specific Requirements](#2-pr-specific-requirements)
    - [Test Suite](#test-suite)
    - [README Translations](#readme-translations)
  - [Dependencies](#dependencies)
  - [Roadmap](#roadmap)
  - [License](#license)

<!-- TOC -->

## Code of Conduct

This project and everyone participating in it are governed by the [Code of Conduct](CODE_OF_CONDUCT.md). By
participating, you are expected to uphold this code. Please report unacceptable behavior
to [stoianov.maksym+bootgs@gmail.com](mailto:stoianov.maksym+bootgs@gmail.com).

## Directory Structure

The project is organized as follows:

- [**`config/`**](config/) — Configuration files for build tools and environment.
- [**`docs/`**](docs/) — Documentation and assets.
- [**`scripts/`**](scripts/README.md) — Maintenance scripts, one folder per script with a short `README.md`.
- [**`src/`**](src/) — Source code of the framework.
- [**`test/`**](test/) — Test suites mirroring the `src` structure.

How the components in `src/` fit together is described in [Design](docs/design.md).

## Development Setup

### Requirements

#### Node.js

[Node.js](https://nodejs.org/en/) (latest LTS recommended) is required for development.

#### pnpm

[pnpm](https://pnpm.io/) is used for dependency management and scripts. The version is pinned in the
`packageManager` field of `package.json`; `corepack enable` installs it for you.

### Actual Setup

1. **Fork** the repository on GitHub.
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/<your_username>/boot.git
   cd boot
   ```
3. **Add upstream remote**:
   ```bash
   git remote add upstream https://github.com/bootgs/boot.git
   ```
4. **Install dependencies** from the lockfile:
   ```bash
   pnpm install --frozen-lockfile
   ```
5. **Build the project**:
   ```bash
   pnpm run build
   ```

## Development Cycle

### Basic Development Workflow

1. Pick or open an [issue](https://github.com/bootgs/boot/issues): every change belongs to one. Start the work
   with `pnpm run task:start <issue>`. It makes the branch `<type>/<issue>-<slug>` from `develop` and moves the
   issue to "In Progress" on the [board](https://github.com/orgs/bootgs/projects/1). Without the GitHub CLI, make
   such a branch from `develop` by hand.
2. Hack, hack, hack.
3. Run every check that CI runs on the code — type check, lint, formatting, structure and documentation checks,
   and the [tests](#test-suite):
   ```bash
   pnpm run check
   ```
   Each step also runs on its own: `pnpm run type:check`, `pnpm run lint`, `pnpm run format`, `pnpm test`.
4. Commit your changes following the [Commit Message Guidelines](#commit-message-guidelines), sign them off
   ([DCO](#developer-certificate-of-origin)) with `git commit -s` and create a Pull Request. The `commit-msg` git
   hook and the `commits` job in CI check the message format.
5. Open the pull request into `develop` and write `Closes #<issue>` in its description, or `Refs #<issue>` when
   work on the issue remains. The `linked-issue` job in CI checks both; the merge closes the issue and the board
   moves it to "Done".

### Commit Message Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification. Structured commit messages allow automated tools like [Release Please](https://github.com/googleapis/release-please-action) to generate changelogs and determine semantic version bumps automatically.

#### Commit Format

```text
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

#### Commit Types

| Type       | Description                                                  | Release Impact  |
| :--------- | :----------------------------------------------------------- | :-------------- |
| `feat`     | A new feature                                                | Minor (`0.x.0`) |
| `fix`      | A bug fix                                                    | Patch (`0.0.x`) |
| `docs`     | Documentation changes only                                   | None            |
| `style`    | Formatting, missing semi-colons, whitespace (no code change) | None            |
| `refactor` | Code restructuring without adding features or fixing bugs    | None            |
| `perf`     | Performance improvements                                     | Patch / None    |
| `test`     | Adding or updating tests                                     | None            |
| `build`    | Changes to build configuration or dependencies               | None            |
| `ci`       | Changes to CI workflows and scripts                          | None            |
| `chore`    | Routine tasks, maintenance, or tooling changes               | None            |

#### Scopes

The scope specifies the affected module or package (e.g., `core`, `decorators`, `router`, `service`, `domain`, `pipes`, `validation`, `config`). Scope is optional but encouraged for clarity.

#### Breaking Changes

Breaking changes should be indicated by an exclamation mark `!` before the colon in the header or by a `BREAKING CHANGE:` footer. This triggers a Major version bump (`x.0.0`).

```text
feat(core)!: drop support for legacy handler format
```

#### Rules & Best Practices

- **Imperative mood**: Use the imperative, present tense ("add", "fix", "change", not "added", "fixes", "changing").
- **Case**: Start the description in lowercase.
- **Punctuation**: Do not end the description with a period (`.`).
- **Issue references**: Reference relevant issue numbers when applicable (e.g., `(fixes #100)`).

#### Examples

- `feat(decorators): add @SheetController and @DocController`
- `fix(router): resolve route inheritance issues in controllers (fixes #100)`
- `docs: update README with new response features`
- `refactor(core): cleanup enums, types and repository helpers`
- `test: add unit tests for ResponseBuilder`
- `chore: update dependencies`

### Developer Certificate of Origin

All contributions are accepted under the [Developer Certificate of Origin 1.1](https://developercertificate.org/)
(DCO). By signing off a commit you certify that you wrote the change or otherwise have the right to submit it under
the project's licence:

```text
Developer Certificate of Origin
Version 1.1

Copyright (C) 2004, 2006 The Linux Foundation and its contributors.

Everyone is permitted to copy and distribute verbatim copies of this
license document, but changing it is not allowed.


Developer's Certificate of Origin 1.1

By making a contribution to this project, I certify that:

(a) The contribution was created in whole or in part by me and I
    have the right to submit it under the open source license
    indicated in the file; or

(b) The contribution is based upon previous work that, to the best
    of my knowledge, is covered under an appropriate open source
    license and I have the right under that license to submit that
    work with modifications, whether created in whole or in part
    by me, under the same open source license (unless I am
    permitted to submit under a different license), as indicated
    in the file; or

(c) The contribution was provided directly to me by some other
    person who certified (a), (b) or (c) and I have not modified
    it.

(d) I understand and agree that this project and the contribution
    are public and that a record of the contribution (including all
    personal information I submit with it, including my sign-off) is
    maintained indefinitely and may be redistributed consistent with
    this project or the open source license(s) involved.
```

Every commit in a pull request must carry a `Signed-off-by:` trailer with the name and email of the commit author.
Git adds it for you with `-s`:

```bash
git commit -s -m "fix(router): handle empty path"
```

This produces:

```text
Signed-off-by: Your Name <your.email@example.com>
```

Use your real name (no anonymous contributions) and the same email as the commit author. A
[DCO check](.github/workflows/dco.yml) runs on every pull request. To sign off commits you already made:

```bash
git rebase --signoff origin/develop
git push --force-with-lease
```

Commits written with the help of AI assistants are signed off by the human author, who is responsible for them;
see [Tools and AI Assistance](docs/tools-and-ai.md).

### Community PR Guidelines

#### 1. General Requirements

- **Follow the Style Guide**: Adhere to the project's coding standards (TypeScript, decorators, DI).
- **TypeScript Compliance**: No `ts-ignore` unless absolutely necessary (and documented).
- **Avoid Repetitive Code**: Reuse existing utilities and patterns.
- **Testing**: PRs **must include tests**.
- **Typos**: Use a spell-checker to avoid typos in code and documentation.

#### 2. PR Specific Requirements

- **Small PRs**: Focus on a single feature or fix per PR.
- **Naming**: Use clear and descriptive PR titles.
- **Sign-off**: Every commit is signed off ([DCO](#developer-certificate-of-origin)).

### Test Suite

The project uses [Vitest](https://vitest.dev/) for testing. Where a test goes, how it is named and how to write one
is described in [Testing](docs/testing.md).

- **Run all tests**:
  ```bash
  pnpm run test
  ```
- **Watch mode**:
  ```bash
  pnpm run dev
  ```

### README Translations

`README.md` (English) in the repository root is the source of truth; the `docs/readme/README.<lang>.md` files are
AI-assisted translations of it. When you change `README.md`, update the translations in the same pull request (or say
in the PR that they need an update): keep the same `##`/`###` headings, the language switcher line and the version in
the translation note in sync with `package.json`. Translate prose only — code, API names and commands stay as they
are, and links to `docs/` keep pointing to the English guides. Links in a translation are relative to `docs/readme/`:
other translations are `README.<lang>.md`, English is `../../README.md`, root files are `../../<file>` and guides are
`../guide/<page>.md`. Check the result with:

```bash
pnpm run docs:check-i18n
```

## Dependencies

**Obtaining.** Dependencies come from the npm registry. `pnpm-lock.yaml` is committed and pins every direct and
transitive version with its integrity hash; install with `pnpm install --frozen-lockfile`, which installs exactly
what the lockfile says. Commit `package.json` and `pnpm-lock.yaml` together whenever a dependency changes. pnpm does
not hoist transitive packages, so every package imported in `src`, `test`, `config` or `scripts` must be declared in
`package.json`.

**Selecting.** Runtime dependencies are kept to a minimum. The published package currently depends on:

| Package                                                                | Licence    | Used for                                 |
| :--------------------------------------------------------------------- | :--------- | :--------------------------------------- |
| [`apps-script-utils`](https://www.npmjs.com/package/apps-script-utils) | Apache-2.0 | type guards and string/path helpers      |
| [`reflect-metadata`](https://www.npmjs.com/package/reflect-metadata)   | Apache-2.0 | decorator metadata (`Reflect.*Metadata`) |

Everything else in `package.json` is a `devDependency` (build, lint, test) and is not shipped. A new dependency,
runtime or development, needs a reason in the issue or pull request and must be:

- free/open-source software; a runtime dependency must use a licence on the CI allow-list: `Apache-2.0`, `MIT`,
  `BSD-2-Clause`, `BSD-3-Clause`, `ISC` or `0BSD` (the `licences` step in [ci.yml](.github/workflows/ci.yml) fails
  otherwise);
- actively maintained (recent releases, issues answered) and without known high or critical vulnerabilities;
- small for what it does: prefer a few lines of our own code over a package for a trivial helper.

**Tracking.**

- [Dependabot](.github/dependabot.yml) checks npm packages and GitHub Actions weekly and opens pull requests against
  `develop`. Minor and patch updates are grouped into one pull request per group (`dev-dependencies`,
  `production-dependencies`, `github-actions`); major versions are not proposed automatically and are upgraded by
  hand, one at a time.
- CI runs `pnpm audit --prod --audit-level=high` on every pull request and push to `main` and `develop`, so a
  known high or critical vulnerability in a runtime dependency fails the build.
- GitHub Actions in workflows are pinned to full commit SHAs, with the version in a comment.
- [OpenSSF Scorecard](.github/workflows/scorecard.yml) runs weekly and on pushes to `main`, and reports supply-chain
  issues such as unpinned dependencies to code scanning.
- Each GitHub release carries a CycloneDX SBOM of the runtime dependency tree.

## Roadmap

The current vision for the project's development can be found in the [Roadmap](ROADMAP.md). Please note that the
roadmap is for informational purposes and is subject to change.

## License

By contributing to **Boot.gs**, you agree that your contributions will be licensed under
the [Apache-2.0 License](LICENSE).
