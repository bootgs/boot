#!/usr/bin/env node
/**
 * Claude Code hook: gives an assistant the protocols of a file it writes and of a command it runs.
 *
 * It reads the hook input (JSON on standard input) of a `PreToolUse` event.
 *
 * For the `Write` and `Edit` tools it takes the path of the file and compares it with the `paths`
 * patterns in the header of every protocol in `docs/protocols/`. For each protocol that matches it
 * prints the checklist as additional context for the assistant, and the tool runs.
 *
 * For the `Bash` tool it takes the command line and compares it with the `commands` of every
 * protocol. A command such as `git commit` cannot be taken back, so the first attempt of a session
 * is refused with the checklist as the reason; the second attempt runs.
 *
 * A protocol is shown once for each session, for a file and for a command separately. On any error
 * of its own the hook prints nothing and exits 0: it never holds a tool because it is broken.
 *
 * Usage (see `.claude/settings.json`):
 *   node scripts/protocol-hint/main.mjs < hook-input.json
 */
import { readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { commandProtocols } from "./utils/commandProtocols.mjs";
import { gateOf } from "./utils/gateOf.mjs";
import { hintOf } from "./utils/hintOf.mjs";
import { matchingProtocols } from "./utils/matchingProtocols.mjs";
import { protocolOf } from "./utils/protocolOf.mjs";
import { unseen } from "./utils/unseen.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

/**
 * Runs the script.
 *
 * @returns {number} The exit code, always 0.
 */
function main() {
  try {
    const input = JSON.parse(readFileSync(0, "utf8"));
    const folder = join(ROOT, "docs", "protocols");
    const protocols = readdirSync(folder)
      .filter((name) => name.endsWith(".md") && name !== "README.md")
      .map((name) =>
        protocolOf(`docs/protocols/${name}`, readFileSync(join(folder, name), "utf8"))
      );
    const session = String(input.session_id ?? "none").replace(/[^\w-]/g, "_");
    const state = join(tmpdir(), `bootgs-protocol-hint-${session}.json`);
    const line = input.tool_input?.command;

    if (typeof line === "string") {
      const matched = commandProtocols(line, protocols);
      const fresh = unseen(
        state,
        matched.map(({ protocol }) => `command:${protocol.file}`)
      );
      const gates = matched
        .filter(({ protocol }) => fresh.includes(`command:${protocol.file}`))
        .map(({ protocol, command }) => gateOf(protocol, command));

      if (gates.length > 0) {
        console.log(
          JSON.stringify({
            hookSpecificOutput: {
              hookEventName: "PreToolUse",
              permissionDecision: "deny",
              permissionDecisionReason: gates.join("\n\n")
            }
          })
        );
      }

      return 0;
    }

    const target = input.tool_input?.file_path;

    if (typeof target !== "string" || target === "") return 0;

    const path = relative(ROOT, isAbsolute(target) ? target : resolve(input.cwd ?? ROOT, target))
      .split(sep)
      .join("/");

    if (path.startsWith("../")) return 0;

    const matched = matchingProtocols(path, protocols);
    const fresh = unseen(
      state,
      matched.map((protocol) => protocol.file)
    );
    const hints = matched
      .filter((protocol) => fresh.includes(protocol.file))
      .map((protocol) => hintOf(protocol, path));

    if (hints.length > 0) {
      console.log(
        JSON.stringify({
          hookSpecificOutput: { hookEventName: "PreToolUse", additionalContext: hints.join("\n\n") }
        })
      );
    }
  } catch {
    // A broken input or protocol must not stop the tool.
  }

  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
