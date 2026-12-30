import assert from "node:assert/strict";
import { test } from "node:test";
import { gateOf } from "./gateOf.mjs";

const PROTOCOL = {
  file: "docs/protocols/commit.md",
  name: "Commit",
  body: "# Commit\n\n- [ ] The maintainer asked for the commit."
};

test("names the protocol, its file and the command, then gives the checklist", () => {
  const lines = gateOf(PROTOCOL, "git commit").split("\n");

  assert.equal(
    lines[0],
    'The protocol "Commit" (docs/protocols/commit.md) applies to `git commit`.'
  );
  assert.match(lines[1], /did not run.*run the command again:$/);
  assert.deepEqual(lines.slice(2), [
    "",
    "# Commit",
    "",
    "- [ ] The maintainer asked for the commit."
  ]);
});

test("does not say that the command ran", () => {
  assert.doesNotMatch(gateOf(PROTOCOL, "git commit"), /\bhas run\b|\bwas run\b/);
});
