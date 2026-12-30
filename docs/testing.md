# Testing

The project is tested with [Vitest](https://vitest.dev/). Tests run in Node.js, while the library itself runs in
the Google Apps Script runtime, so a test supplies the Apps Script globals it needs.

## Commands

```bash
pnpm test                        # all tests, about a minute
pnpm run test:unit               # test/unit only
pnpm run test:integration        # test/integration only
pnpm exec vitest run <path>      # one file or folder
pnpm run dev                     # watch mode
pnpm run test:cov                # with a coverage report
pnpm run test:scripts            # tests of the scripts in scripts/
pnpm run test:mutation           # mutation testing of the changed lines, a minute or more
```

## Where a test goes

- `test/unit/` mirrors `src/`. A unit usually has its own folder with one file per kind of case:
  `<Name>.positive.unit.test.ts`, `<Name>.negative.unit.test.ts`, `<Name>.boundary.unit.test.ts`. A file for one
  topic of a larger unit is named after the topic, for example `ResponseBuilder.mimeTypes.unit.test.ts`.
- `test/integration/` holds tests that run several components together, named
  `<Name>.<kind>.integration.test.ts`.
- The `*.test.ts` files directly in `test/` are older feature-level tests; put new tests under `test/unit/` or
  `test/integration/`.

`pnpm run check:structure` fails when a file under `test/unit/` or `test/integration/` does not carry the matching
`.unit.test.ts` or `.integration.test.ts` suffix.

## Tests of the scripts

A script in `scripts/` keeps every function in a file of its own under a subfolder such as `utils/`, and its
entry file `main.mjs` runs `main` only when it is started as a program; the layout is in
[scripts/README.md](../scripts/README.md). The tests of a function are next to it, in `<function>.test.mjs`, and
use the Node.js test runner (`node:test`, `node:assert/strict`), not Vitest, so that a script and its tests need no
installed package. `pnpm run test:scripts` runs them; they are part of `pnpm run check`.

## Mutation testing

Coverage says which lines the tests execute; mutation testing says which changes of behaviour they notice.
`pnpm run test:mutation` mutates the lines of `src/` that the branch changed and lists the mutants that no test
failed on; see [scripts/mutate](../scripts/mutate/README.md). It is slow and fails nothing, so run it by hand
before a pull request that changes logic.

## Writing a test

- Import the code under test through the `src/...` alias (`import { Router } from "src/service"`), not through a
  relative path. Code inside `src/` itself uses relative imports.
- A test that declares decorated classes or reads metadata starts with `import "reflect-metadata";`.
- Apps Script globals such as `ContentService` and `HtmlService` do not exist in Node.js. Stub the ones a test
  needs with `vi.stubGlobal(...)`, as `test/unit/service/ResponseBuilder/` does.
- `describe`, `it` and `expect` are available as globals, and most files also import them from `vitest`; either
  form works.

The ESLint rules `@typescript-eslint/no-explicit-any` and `@typescript-eslint/no-unused-vars` are off under
`test/`.
