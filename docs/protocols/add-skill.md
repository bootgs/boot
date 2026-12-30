---
name: Add a skill
description: Steps for a new skill that teaches an assistant a procedure of this repository.
trigger: When you add or change a file under .agents/skills/
paths:
  - .agents/skills/**
  - skills-lock.json
enforced-by:
  - pnpm run code-health
---

# Add a skill

- [ ] A skill from another repository is installed with
      `pnpm dlx skills add <owner>/<repo> --skill <name> --agent universal claude-code -y`; the folder, the link
      in `.claude/skills/` and `skills-lock.json` are committed, and `.agents/skills/<name>/` is in
      `.prettierignore`.
- [ ] An installed skill was read in full, its licence is compatible with Apache-2.0, and its files are not
      edited here.
- [ ] A skill of this repository is `.agents/skills/<name>/SKILL.md` with a link `.claude/skills/<name>`; it
      names real files and commands and links to the documents instead of repeating them.
- [ ] The skill was tried on a real task, or the report says that it was not.
