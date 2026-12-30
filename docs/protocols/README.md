# Protocols

A protocol is a checklist for one kind of work in this repository. Follow the protocol whose trigger matches
what you are doing, and go through every item: an item that does not apply is skipped on purpose, not by
omission. Protocols do not repeat the documents they link to.

| Protocol                                          | Trigger                                                     |
| :------------------------------------------------ | :---------------------------------------------------------- |
| [Start a task](start-task.md)                     | When the maintainer gives a task, before the first edit     |
| [Change code](change-code.md)                     | Before you report a change as done                          |
| [Commit](commit.md)                               | When the maintainer asks for a commit                       |
| [Open a pull request](pull-request.md)            | When the maintainer asks for a pull request                 |
| [Release](release.md)                             | When the maintainer asks for a release                      |
| [Add a dependency](add-dependency.md)             | Before you add or upgrade a package in package.json         |
| [Change the README](change-readme.md)             | When you change README.md                                   |
| [Add a script](add-script.md)                     | When you add a file under scripts/                          |
| [Add a skill](add-skill.md)                       | When you add or change a file under .agents/skills/         |
| [Add a rule](add-rule.md)                         | Before you add a rule to AGENTS.md, REVIEW.md or a protocol |
| [Change a check](change-check.md)                 | When you change a file that configures a check              |
| [Handle a vulnerability](report-vulnerability.md) | When you find or are told about a vulnerability             |

## Format

A protocol is a Markdown file in this folder that starts with a YAML header:

| Field         | Required | Meaning                                                      |
| :------------ | :------- | :----------------------------------------------------------- |
| `name`        | yes      | Name of the protocol; the same as its `#` heading            |
| `description` | yes      | One sentence on what the protocol is for                     |
| `trigger`     | yes      | The moment when the protocol applies                         |
| `paths`       | no       | Glob patterns of the files whose change makes it apply       |
| `commands`    | no       | Commands, such as `git commit`, whose run makes it apply     |
| `enforced-by` | no       | The commands, hooks and CI jobs that check part of the items |

The body is the `#` heading and a list of `- [ ]` items. Each item is one statement that is true or false.
`pnpm run code-health` checks the header, the items and that this page lists every protocol.

In Claude Code the hook [protocol-hint](../../scripts/protocol-hint/README.md) shows a protocol when the
assistant is about to write a file that matches `paths`, and holds the first run of a command in `commands` until
the assistant has read the checklist.
