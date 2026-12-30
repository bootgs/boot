---
name: Add a script
description: Steps for a new maintenance script.
trigger: When you add a file under scripts/
paths:
  - scripts/**
enforced-by:
  - pnpm run check:structure
  - pnpm run test:scripts
---

# Add a script

- [ ] A rule that a script can check is a script, not an instruction in `AGENTS.md`.
- [ ] The script is in its own folder, `scripts/<name>/`, with a short `README.md`: what it does, how to run it,
      what runs it.
- [ ] It has a row in [scripts/README.md](../../scripts/README.md).
- [ ] It uses Node.js built-in modules only, or the new package followed [Add a dependency](add-dependency.md).
- [ ] The folder follows the layout in [scripts/README.md](../../scripts/README.md): `main.mjs` holds only `main`,
      and every other function has a file of its own under `utils/` or a folder with a better name.
- [ ] The script is self-contained: it imports nothing from another script or from the code of the project.
- [ ] A function has tests next to it, in `<function>.test.mjs`; the tests include input that must fail.
- [ ] A check that must hold for every change runs in `pnpm run check` and in CI.
