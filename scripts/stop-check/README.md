# stop-check

A [Claude Code hook](https://code.claude.com/docs/en/hooks) for the `Stop` event. It runs `lefthook run changed`
([lefthook.yml](../../lefthook.yml)) and gives the failures to the assistant, once for each turn.

```bash
echo '{"stop_hook_active":false}' | node scripts/stop-check/main.mjs   # exit 2 and the failures, or exit 0
```
