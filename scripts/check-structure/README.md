# check-structure

Checks repository layout rules that no other tool covers:

- a `.ts` file under `test/unit/` ends with `.unit.test.ts`, and one under `test/integration/` ends with
  `.integration.test.ts`;
- every entry of `scripts/` is a folder with a `README.md` and at least one script;
- the only `.mjs` files directly in a script folder are `main.mjs` and `*.config.mjs`;
- a `.mjs` file under `scripts/`, except a test, declares one function at most;
- a relative import in a script stays inside the folder of that script;
- `scripts/README.md` links the `README.md` of every script folder;
- a function in a subfolder of a script has a `<function>.test.mjs` file next to it;
- every protocol in `docs/protocols/` has a valid header, a checklist and a row in
  [docs/protocols/README.md](../../docs/protocols/README.md).

```bash
pnpm run check:structure
```

Runs in CI and in `pnpm run check`.
