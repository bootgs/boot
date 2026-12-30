# code-health

Checks the rules of the repository that no other tool covers. A rule has an id, is one function in `rules/` and
is listed in `constants/rules.mjs`:

| Rule             | What holds                                                                                                                                      |
| :--------------- | :---------------------------------------------------------------------------------------------------------------------------------------------- |
| `test-names`     | a `.ts` file under `test/unit/` ends with `.unit.test.ts`, one under `test/integration/` with `.integration.test.ts`                            |
| `script-folders` | every entry of `scripts/` is a folder with a `README.md`; its only top-level `.mjs` files are `main.mjs` and `*.config.mjs`                     |
| `script-files`   | a `.mjs` file under `scripts/`, except a test, declares one function at most                                                                    |
| `script-imports` | a relative import in a script stays inside the folder of that script                                                                            |
| `script-index`   | `scripts/README.md` links the `README.md` of every script folder                                                                                |
| `script-tests`   | a function in a subfolder of a script has a `<function>.test.mjs` file next to it                                                               |
| `protocols`      | every protocol in `docs/protocols/` has a valid header, a checklist and a row in [the index](../../docs/protocols/README.md)                    |
| `skills`         | a skill is `.agents/skills/<name>/SKILL.md` with a link in `.claude/skills/`; a skill of `skills-lock.json` is present and in `.prettierignore` |
| `agent-rules`    | `AGENTS.md` has the section "Rules that always apply" with seven items at most ([Add a rule](../../docs/protocols/add-rule.md))                 |

```bash
pnpm run code-health                          # every rule
pnpm run code-health --rule=script-tests      # one rule; repeat --rule for more
pnpm run code-health --list                   # the ids of the rules
```

To add a rule, write `rules/<name>.mjs` with its tests and add it to `constants/rules.mjs` and to the table.
