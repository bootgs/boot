# check-structure

Checks repository layout rules that no other tool covers:

- a `.ts` file under `test/unit/` ends with `.unit.test.ts`, and one under `test/integration/` ends with
  `.integration.test.ts`;
- every entry of `scripts/` is a folder with a `README.md` and at least one script;
- every protocol in `docs/protocols/` has a valid header, a checklist and a row in
  [docs/protocols/README.md](../../docs/protocols/README.md).

```bash
pnpm run check:structure
```

Runs in CI and in `pnpm run check`.
