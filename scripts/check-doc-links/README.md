# check-doc-links

Checks that the Markdown files of the repository refer to things that exist:

- relative links and images point to files that exist;
- a path in inline code that starts with a top-level folder (`src/`, `test/`, `scripts/`, `docs/`, `config/`,
  `.github/`, `.claude/`, `.agents/`) exists. A path with a placeholder or a pattern, such as `scripts/<name>/`, is skipped;
- a script named after `pnpm run`, in inline code or in a code block, is a script of `package.json`.

External links and same-page anchors are not checked; `CHANGELOG.md`, `LICENSES/` and generated folders are
skipped. `README.md`, its translations and `docs/guide/` describe a project that uses the library, so only their
links are checked.

```bash
pnpm run docs:check-links
```

Runs in CI and in `pnpm run check`.

A link in the file system is not followed, and a skill installed from another repository (one that
`skills-lock.json` lists) is skipped: it is a copy that describes any repository.
