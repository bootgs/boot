import assert from "node:assert/strict";
import { test } from "node:test";
import { hintOf } from "./hintOf.mjs";

test("names the protocol, its file, the edited file and the trigger, then gives the checklist", () => {
  const hint = hintOf(
    {
      file: "docs/protocols/add-script.md",
      name: "Add a script",
      trigger: "When you add a file under scripts/",
      body: "# Add a script\n\n- [ ] The script has a README."
    },
    "scripts/mutate/main.mjs"
  );

  assert.equal(
    hint,
    [
      'The protocol "Add a script" (docs/protocols/add-script.md) applies to scripts/mutate/main.mjs.',
      "Trigger: When you add a file under scripts/. Go through every item before you report the change as done:",
      "",
      "# Add a script",
      "",
      "- [ ] The script has a README."
    ].join("\n")
  );
});
