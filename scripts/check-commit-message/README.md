# check-commit-message

Checks commit messages against [Commit Message Guidelines](../../CONTRIBUTING.md#commit-message-guidelines): the
header is `<type>(<scope>): <description>` with a known type and no trailing period. Merge, `Revert "..."`,
`fixup!` and `squash!` commits are skipped.

```bash
node scripts/check-commit-message/check-commit-message.mjs <file>            # one message; also requires Signed-off-by
node scripts/check-commit-message/check-commit-message.mjs --range <a>..<b>  # every commit in a range
```

The `commit-msg` git hook runs the first form; the `commits` job in CI runs the second on pull requests, where the
sign-off is checked by the `dco` workflow instead.
