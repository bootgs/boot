# AGENTS.md

Entry point for AI assistants working in this repository. It holds the few rules that no tool checks and says
where everything else is written down. Do not copy rules from the linked files into this one.

Boot.gs (`bootgs` on npm) is a decorator-based framework for Google Apps Script. Code in `src/` runs in the Apps
Script runtime, not in Node.js; Node.js only builds, lints and tests it.

## Where to look

| For                                                         | Read                                         |
| :---------------------------------------------------------- | :------------------------------------------- |
| Setup, workflow, commit format, sign-off, dependency policy | [CONTRIBUTING.md](CONTRIBUTING.md)           |
| How the components in `src/` fit together                   | [docs/design.md](docs/design.md)             |
| Where a test goes and how to write one                      | [docs/testing.md](docs/testing.md)           |
| What each maintenance script does                           | [scripts/README.md](scripts/README.md)       |
| Using the framework: decorators, responses, examples        | [docs/guide/](docs/guide/README.md)          |
| Rules for AI-assisted contributions                         | [docs/tools-and-ai.md](docs/tools-and-ai.md) |
| Reporting a vulnerability                                   | [SECURITY.md](SECURITY.md)                   |

## Checks

`pnpm run check` runs everything CI runs on the code: type check, ESLint, Prettier, the structure and
documentation checks, and the tests. Run it before you report a change as done; while you work, run the single
step you need (`pnpm run lint`, `pnpm exec vitest run <path>`). Rules that these tools enforce are not listed
here: when a check fails, fix the cause instead of working around the check.

## Rules no tool checks

- Use pnpm, not npm or yarn, for installing and for running scripts.
- When you change `README.md`, update the translations in `docs/readme/` in the same change. The translation
  check compares structure, not prose.
- Do not edit `CHANGELOG.md` or `version` in `package.json`; Release Please writes them.
- A new dependency needs a reason in the pull request.
- Add a `Co-Authored-By:` trailer naming the assistant to commits you write.
- Commit, push or open a pull request only when the maintainer asks.
- A new script goes into its own folder under `scripts/` with a short `README.md`, and gets a row in
  [scripts/README.md](scripts/README.md).
- **Licensing.** Do not reproduce code or text from other projects under a licence incompatible with Apache-2.0,
  including frameworks whose ideas this project borrows.
- **Security.** Do not describe a vulnerability in a public issue, pull request, commit or comment.
