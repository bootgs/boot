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
| Checklists for a commit, a pull request, a dependency, ...  | [docs/protocols/](docs/protocols/README.md)  |
| Where a test goes and how to write one                      | [docs/testing.md](docs/testing.md)           |
| What each maintenance script does                           | [scripts/README.md](scripts/README.md)       |
| Using the framework: decorators, responses, examples        | [docs/guide/](docs/guide/README.md)          |
| Procedures an assistant loads when a task needs them        | [.agents/skills/](.agents/skills/)           |
| Rules for AI-assisted contributions                         | [docs/tools-and-ai.md](docs/tools-and-ai.md) |
| What a review flags and what it leaves alone                | [REVIEW.md](REVIEW.md)                       |
| Which check runs for which files, at a commit and a push    | [lefthook.yml](lefthook.yml)                 |
| Reporting a vulnerability                                   | [SECURITY.md](SECURITY.md)                   |

## Checks

`pnpm run check` runs everything CI runs on the code: type check, ESLint, Prettier, `code-health`, the unused-code
and documentation checks, and the tests. Run it before you report a change as done. While you work,
`pnpm run check:changed` runs only the checks that belong to the files you changed; the git hooks run the same
checks at a commit, and in Claude Code a hook runs them when you finish a turn. Rules that these tools enforce are
not listed here: when a check fails, fix the cause instead of working around the check.

## Protocols

Work that has steps has a protocol: a checklist with a trigger in [docs/protocols/](docs/protocols/README.md).
Before you start a task, change code, commit, open a pull request, release, add a dependency, change `README.md`, add a
script, add a skill, add a rule, change a check or handle a vulnerability, read the matching protocol and go
through every item.

Work follows one path: an issue on the board, `pnpm run task:start <issue>`, commits on the branch of the issue, a
pull request into `develop` that names the issue, and a release from `develop` into `main`.

## Rules that always apply

- Use pnpm, not npm or yarn, for installing and for running scripts.
- Commit, push, open a pull request or merge only when the maintainer asks.
- Do not edit `CHANGELOG.md` or `version` in `package.json`; Release Please writes them.
- **Licensing.** Do not reproduce code or text from other projects under a licence incompatible with Apache-2.0,
  including frameworks whose ideas this project borrows.
- **Security.** Do not describe a vulnerability in a public issue, pull request, commit or comment.
