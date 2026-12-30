# check-doc-links

Checks that relative links and images in the repository's Markdown files point to files that exist. External
links, same-page anchors and code blocks are not checked; `CHANGELOG.md`, `LICENSES/` and generated folders are
skipped.

```bash
pnpm run docs:check-links
```

Runs in CI and in `pnpm run check`.
