# Tools and AI Assistance

## AI assistants

Boot.gs is developed with the help of AI coding assistants, currently
[Anthropic Claude](https://www.anthropic.com/claude) and [Google Antigravity](https://antigravity.google/).
They are used for tasks such as drafting code, tests and documentation, reviewing changes and investigating issues.

## Rules

- **Humans are responsible.** Every change is reviewed by a human maintainer before it is merged. The author of
  a commit is responsible for it, whether or not an assistant helped write it, and certifies the
  [Developer Certificate of Origin](../CONTRIBUTING.md#developer-certificate-of-origin) for it.
- **Transparency.** Commits written with substantial AI assistance carry a `Co-Authored-By:` trailer naming the
  assistant, for example:

  ```text
  Co-Authored-By: Claude <noreply@anthropic.com>
  ```

- **Same quality bar.** AI-assisted changes go through the same CI checks, tests and review as any other change.
- **No secrets or private data.** Credentials, personal data and non-public material are never shared with
  assistants.
- **Licensing.** Contributors must make sure that AI-generated content does not reproduce third-party code under
  an incompatible licence.

Contributors are welcome to use AI assistants under the same rules.

## Claude Code setup

`.claude/settings.json` applies to everyone who opens the repository with [Claude Code](https://claude.com/claude-code):

- two hooks, [protocol-hint](../scripts/protocol-hint/README.md) and [stop-check](../scripts/stop-check/README.md);
- the check commands run without a prompt;
- the plugin `typescript-lsp`, which needs `pnpm add -g typescript-language-server typescript`.

Skills are in `.agents/skills/`; see [Add a skill](protocols/add-skill.md). A setting only you want goes into
`settings.local.json` next to it, which Git ignores.
