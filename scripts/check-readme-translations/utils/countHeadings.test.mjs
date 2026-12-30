import assert from "node:assert/strict";
import { test } from "node:test";
import { countHeadings } from "./countHeadings.mjs";

test("counts the ## and ### headings outside code blocks", () => {
  const lines = [
    "# Title",
    "## One",
    "### One.one",
    "```md",
    "## Not a heading",
    "```",
    "~~~",
    "### Not a heading",
    "~~~",
    "#### Deeper",
    "##No space",
    "## Two"
  ];

  assert.deepEqual(countHeadings(lines), { h2: 2, h3: 1 });
});
