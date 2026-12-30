# pre-push

The `pre-push` git hook ([`.husky/pre-push`](../../.husky/pre-push)). It does what
[`pre-commit`](../pre-commit/README.md) does and then runs the full test suite, so a push takes about a minute.

```bash
bash scripts/pre-push/pre-push.sh
```
