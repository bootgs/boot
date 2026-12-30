# protocol-hint

A [Claude Code hook](https://code.claude.com/docs/en/hooks) for `Write` and `Edit`. It gives the assistant the
checklist of every [protocol](../../docs/protocols/README.md) whose `paths` match the file, once for each session.
It never blocks a tool.

```bash
echo '{"session_id":"try","tool_input":{"file_path":"scripts/new/main.mjs"}}' | node scripts/protocol-hint/main.mjs
```
