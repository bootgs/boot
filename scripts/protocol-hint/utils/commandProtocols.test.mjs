import assert from "node:assert/strict";
import { test } from "node:test";
import { commandProtocols } from "./commandProtocols.mjs";

const PROTOCOLS = [
  { name: "Commit", commands: ["git commit"] },
  { name: "Change code", commands: [] },
  { name: "Open a pull request", commands: ["gh pr edit", "gh pr create"] }
];

test("lists the protocols of a command line with the command that matched", () => {
  assert.deepEqual(
    commandProtocols("git commit -s && gh pr create --base develop", PROTOCOLS).map(
      ({ protocol, command }) => [protocol.name, command]
    ),
    [
      ["Commit", "git commit"],
      ["Open a pull request", "gh pr create"]
    ]
  );
});

test("gives nothing for a line that runs no command of a protocol", () => {
  assert.deepEqual(commandProtocols("git status", PROTOCOLS), []);
  assert.deepEqual(commandProtocols("git commit", []), []);
});
