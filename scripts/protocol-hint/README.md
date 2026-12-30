# protocol-hint

A [Claude Code hook](https://code.claude.com/docs/en/hooks) that shows an assistant the protocols that apply to a
file before the assistant writes it. It compares the path of the file with the `paths` patterns in the header of
every protocol in [docs/protocols/](../../docs/protocols/README.md) and gives the checklist of each protocol that
matches as additional context. A protocol is shown once for each session.

`.claude/settings.json` runs it before the `Write` and `Edit` tools. It only informs: it never blocks a tool, and
on any error it prints nothing.

```bash
echo '{"session_id":"try","tool_input":{"file_path":"scripts/new/main.mjs"}}' | node scripts/protocol-hint/main.mjs
```

Other assistants do not run the hook; for them the rule in [AGENTS.md](../../AGENTS.md) is the only trigger.
