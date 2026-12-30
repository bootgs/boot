import assert from "node:assert/strict";
import { test } from "node:test";
import { protocolOf } from "./protocolOf.mjs";

const TEXT = [
  "---",
  "name: Add a script",
  "description: Steps for a new maintenance script.",
  "trigger: When you add a file under scripts/",
  "paths:",
  "  - scripts/**",
  '  - "docs/*.md"',
  "enforced-by:",
  "  - pnpm run check:structure",
  "---",
  "",
  "# Add a script",
  "",
  "- [ ] The script has a README.",
  ""
].join("\n");

test("reads the name, the trigger, the paths and the body", () => {
  assert.deepEqual(protocolOf("docs/protocols/add-script.md", TEXT), {
    file: "docs/protocols/add-script.md",
    name: "Add a script",
    trigger: "When you add a file under scripts/",
    paths: ["scripts/**", "docs/*.md"],
    body: "# Add a script\n\n- [ ] The script has a README."
  });
});

test("does not take the items of another list for paths", () => {
  assert.ok(!protocolOf("a.md", TEXT).paths.includes("pnpm run check:structure"));
});

test("a protocol without paths matches no file", () => {
  const text = TEXT.replace('paths:\n  - scripts/**\n  - "docs/*.md"\n', "");

  assert.deepEqual(protocolOf("a.md", text).paths, []);
});

test("a text without a header gives empty fields and the whole text as the body", () => {
  assert.deepEqual(protocolOf("a.md", "# Notes\n\nNo header.\n"), {
    file: "a.md",
    name: "",
    trigger: "",
    paths: [],
    body: "# Notes\n\nNo header."
  });
});
