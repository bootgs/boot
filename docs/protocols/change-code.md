---
name: Change code
description: Steps for a change to the library, its tests or its configuration.
trigger: Before you report a change as done
paths:
  - src/**
  - test/**
  - config/**
enforced-by:
  - pnpm run check
  - CI job checks
---

# Change code

- [ ] The change does one thing; unrelated fixes go into a separate change.
- [ ] Code in `src/` uses only what the Apps Script runtime has: no Node.js modules or globals.
- [ ] New or changed behaviour has a test, placed and named as [Testing](../testing.md) says.
- [ ] A change to the public API updates its JSDoc and the matching page in the [guide](../guide/README.md).
- [ ] `pnpm run check` passes.
- [ ] `pnpm run build` passes when the change touches the exports or the build configuration.
- [ ] The report says what was checked and what was not.
