---
name: Change the README
description: Steps that keep the README translations in step with README.md.
trigger: When you change README.md
paths:
  - README.md
  - docs/readme/**
enforced-by:
  - pnpm run docs:check-i18n
  - pnpm run docs:check-links
---

# Change the README

- [ ] Every translation in `docs/readme/` has the same change, in its own language
      ([README Translations](../../CONTRIBUTING.md#readme-translations)).
- [ ] Headings were added or removed in every translation, not only in `README.md`.
- [ ] Links inside `docs/readme/` are relative to that folder.
- [ ] `pnpm run docs:check-i18n` and `pnpm run docs:check-links` pass. They compare structure and links, not
      prose: read the translated text again yourself.
