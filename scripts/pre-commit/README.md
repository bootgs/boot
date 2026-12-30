# pre-commit

The `pre-commit` git hook ([`.husky/pre-commit`](../../.husky/pre-commit)). It reports known vulnerabilities
without blocking, then runs the type check, `lint:fix` and `format:fix`, and stops the commit when one of the
three fails. The two fixers change files in the working tree; they do not add the changes to the commit.

```bash
bash scripts/pre-commit/pre-commit.sh
```
