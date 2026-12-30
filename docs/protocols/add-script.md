---
name: Add a script
description: Steps for a new maintenance script.
trigger: When you add a file under scripts/
paths:
  - scripts/**
enforced-by:
  - pnpm run check:structure
---

# Add a script

- [ ] A rule that a script can check is a script, not an instruction in `AGENTS.md`.
- [ ] The script is in its own folder, `scripts/<name>/`, with a short `README.md`: what it does, how to run it,
      what runs it.
- [ ] It has a row in [scripts/README.md](../../scripts/README.md).
- [ ] It uses Node.js built-in modules only, or the new package followed [Add a dependency](add-dependency.md).
- [ ] A check script was run against input that must fail, and it failed.
- [ ] A check that must hold for every change runs in `pnpm run check` and in CI.
