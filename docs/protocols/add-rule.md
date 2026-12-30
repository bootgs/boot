---
name: Add a rule
description: Steps that keep rules for people and assistants few, and move what a tool can check into a tool.
trigger: Before you add a rule to AGENTS.md, REVIEW.md or a protocol
paths:
  - AGENTS.md
  - REVIEW.md
  - docs/protocols/**
enforced-by:
  - pnpm run code-health
---

# Add a rule

- [ ] No script, lint rule, git hook or CI job can check it. When one can, write that instead
      ([Add a script](add-script.md)) and do not write the rule.
- [ ] The rule is not written already: in `CONTRIBUTING.md`, in `REVIEW.md`, in a protocol or in the
      configuration of a tool.
- [ ] It is in the right place: a rule that always applies in `AGENTS.md`, a step of one kind of work in a
      protocol, what a reviewer flags in `REVIEW.md`, a procedure that some sessions need in a
      [skill](add-skill.md).
- [ ] The rule is one statement that is true or false.
- [ ] A rule that a new check now enforces is removed from the text, and the check is named in `enforced-by`.
- [ ] A new protocol has `paths` or `commands`, so that the hook shows it at the moment it applies.
