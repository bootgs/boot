# stop-check

A [Claude Code hook](https://code.claude.com/docs/en/hooks) that runs the checks of the changed files when an
assistant is about to finish its turn. It runs `lefthook run changed`, the group of
[lefthook.yml](../../lefthook.yml) that checks the files that differ from `HEAD`. When a check fails, the
assistant gets the failures and goes on to fix them instead of finishing; the second time it is let through, so a
failure it cannot fix does not loop.

`.claude/settings.json` runs it on the `Stop` event. Without changed files it does nothing.

```bash
echo '{"stop_hook_active":false}' | node scripts/stop-check/main.mjs   # exit 2 and the failures, or exit 0
pnpm run check:changed                                                 # the same checks by hand
```

The hook covers lint, formatting, types, the rules of `code-health`, the documentation checks, the tests of the
scripts and the tests related to the changed files of `src/` and `test/`. It does not replace `pnpm run check`,
which runs every check on every file.
