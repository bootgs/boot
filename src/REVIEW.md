# Review rules for the library

- Flag a breaking change of a public export that the commit header does not mark with `!`.
- Flag a changed public export whose JSDoc and page in [the guide](../docs/guide/README.md) are not updated.
- Flag a new runtime dependency: the package has two on purpose.
- Do not flag two names for one export, such as `SheetController` and `SheetsController`: the aliases are public.
