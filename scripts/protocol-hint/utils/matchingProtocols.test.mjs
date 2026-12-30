import assert from "node:assert/strict";
import { test } from "node:test";
import { matchingProtocols } from "./matchingProtocols.mjs";

const PROTOCOLS = [
  { name: "Change code", paths: ["src/**", "test/**"] },
  { name: "Add a script", paths: ["scripts/**"] },
  { name: "Commit", paths: [] },
  { name: "Review a script", paths: ["scripts/**/*.mjs"] }
];

test("lists every protocol with a matching pattern, in order", () => {
  assert.deepEqual(
    matchingProtocols("scripts/mutate/main.mjs", PROTOCOLS).map((protocol) => protocol.name),
    ["Add a script", "Review a script"]
  );
  assert.deepEqual(
    matchingProtocols("test/unit/Router.positive.unit.test.ts", PROTOCOLS).map(
      (protocol) => protocol.name
    ),
    ["Change code"]
  );
});

test("gives nothing for a file that no pattern matches", () => {
  assert.deepEqual(matchingProtocols("docs/design.md", PROTOCOLS), []);
  assert.deepEqual(matchingProtocols("scripts/mutate/main.mjs", []), []);
});
