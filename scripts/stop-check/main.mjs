#!/usr/bin/env node
/**
 * Claude Code hook: runs the checks of the changed files when an assistant is about to finish.
 *
 * It reads the hook input (JSON on standard input) of a `Stop` event and runs `lefthook run changed`,
 * the group of `lefthook.yml` that checks the files that differ from HEAD. When a check fails, the
 * hook prints the failures to standard error and exits with 2: Claude Code then gives that text to
 * the assistant, which goes on and fixes the cause instead of finishing.
 *
 * The hook holds the assistant three times in a row at most, so that a failure cannot loop for
 * ever. After the third time it lets the assistant finish and tells the user, in a message of the
 * hook, that the checks still fail. A run that passes starts the count again.
 *
 * The hook also lets the assistant finish (exit 0) when the checks pass, when no file changed, and
 * when the input cannot be read or lefthook cannot be started.
 *
 * Usage (see `.claude/settings.json`):
 *   node scripts/stop-check/main.mjs < hook-input.json
 */
import { spawnSync } from "node:child_process";
import { readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { countHold } from "./utils/countHold.mjs";
import { failureReport } from "./utils/failureReport.mjs";
import { shouldCheck } from "./utils/shouldCheck.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const HOLDS = 3;

/**
 * Runs the script.
 *
 * @returns {number} The exit code: 2 when a check failed, otherwise 0.
 */
function main() {
  let input;

  try {
    input = JSON.parse(readFileSync(0, "utf8"));
  } catch {
    return 0;
  }

  if (!shouldCheck(input)) return 0;

  const run = spawnSync(
    join(ROOT, "node_modules", ".bin", "lefthook"),
    ["run", "changed", "--no-auto-install", "--no-tty", "--colors", "off"],
    { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }
  );

  const session = String(input.session_id ?? "none").replace(/[^\w-]/g, "_");
  const state = join(tmpdir(), `bootgs-stop-check-${session}`);

  if (run.error || run.status === 0) {
    rmSync(state, { force: true });

    return 0;
  }

  if (countHold(state) > HOLDS) {
    rmSync(state, { force: true });
    console.log(
      JSON.stringify({
        systemMessage: `The checks of the changed files still fail after ${HOLDS} attempts to fix them: pnpm run check:changed`
      })
    );

    return 0;
  }

  console.error(failureReport(`${run.stdout}\n${run.stderr}`, 120));

  return 2;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
