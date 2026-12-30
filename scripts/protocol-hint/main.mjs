#!/usr/bin/env node
/**
 * Claude Code hook: names the protocols that apply to a file before an assistant writes it.
 *
 * It reads the hook input (JSON on standard input) of a `PreToolUse` event for the `Write` and
 * `Edit` tools, takes the path of the file, and compares it with the `paths` patterns in the header
 * of every protocol in `docs/protocols/`. For each protocol that matches it prints the checklist as
 * additional context for the assistant. A protocol is shown once for each session.
 *
 * The hook only informs: it never blocks a tool, and on any error it prints nothing and exits 0.
 *
 * Usage (see `.claude/settings.json`):
 *   node scripts/protocol-hint/main.mjs < hook-input.json
 */
import { readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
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
    const target = input.tool_input?.file_path;

    if (typeof target !== "string" || target === "") return 0;

    const path = relative(ROOT, isAbsolute(target) ? target : resolve(input.cwd ?? ROOT, target))
      .split(sep)
      .join("/");

    if (path.startsWith("../")) return 0;

    const folder = join(ROOT, "docs", "protocols");
    const protocols = readdirSync(folder)
      .filter((name) => name.endsWith(".md") && name !== "README.md")
      .map((name) =>
        protocolOf(`docs/protocols/${name}`, readFileSync(join(folder, name), "utf8"))
      );
    const session = String(input.session_id ?? "none").replace(/[^\w-]/g, "_");
    const state = join(tmpdir(), `bootgs-protocol-hint-${session}.json`);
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
    // A hint is optional: a broken input or protocol must not stop the tool.
  }

  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
