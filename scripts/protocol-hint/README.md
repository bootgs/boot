# protocol-hint

A [Claude Code hook](https://code.claude.com/docs/en/hooks) for `Write`, `Edit` and `Bash`. It gives the assistant
the checklist of a [protocol](../../docs/protocols/README.md), once for each session:

- before a file is written, of every protocol whose `paths` match the file; the tool runs;
- before a command runs, of every protocol whose `commands` the command line runs. The first attempt is refused
  with the checklist as the reason, because a commit or a pull request cannot be taken back; the second runs.

On an error of its own the hook holds nothing.

```bash
echo '{"session_id":"try","tool_input":{"file_path":"scripts/new/main.mjs"}}' | node scripts/protocol-hint/main.mjs
echo '{"session_id":"try","tool_input":{"command":"git commit -s"}}' | node scripts/protocol-hint/main.mjs
```
