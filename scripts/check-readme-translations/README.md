# check-readme-translations

Checks that the translations in `docs/readme/README.<lang>.md` stay in sync with the root `README.md`: every
language exists, carries the language switcher line, has the same number of `##` and `###` headings, names the
current `package.json` version in its translation note, and has no broken relative links. It does not compare
the prose. See [README Translations](../../CONTRIBUTING.md#readme-translations).

```bash
pnpm run docs:check-i18n
```

Runs in CI and in `pnpm run check`.
