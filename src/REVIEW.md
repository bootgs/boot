# Review rules for the library

Applies to the code in this folder, which runs in the Google Apps Script runtime and is published as the package.

- Flag a use of a Node.js module or global (`node:fs`, `process`, `Buffer`, `require`) and of a browser API that
  Apps Script does not have. The tests run in Node.js, so they do not catch it.
- Flag a change of a public export (a decorator, a class, a type, an option) that does not update its JSDoc and
  the matching page in [the guide](../docs/guide/README.md).
- Flag a breaking change of a public export that the commit header does not mark with `!`.
- Flag a new runtime dependency: the package has two on purpose.
- Do not flag two names for one export, such as `SheetController` and `SheetsController`: the aliases are public.
