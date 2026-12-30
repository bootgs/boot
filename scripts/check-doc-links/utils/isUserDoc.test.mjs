import assert from "node:assert/strict";
import { test } from "node:test";
import { isUserDoc } from "./isUserDoc.mjs";

test("tells the documents about a user project from the others", () => {
  for (const file of ["README.md", "docs/readme/README.uk.md", "docs/guide/pipes.md"]) {
    assert.equal(isUserDoc(file), true, file);
  }

  for (const file of ["AGENTS.md", "docs/design.md", "scripts/README.md", "docs/README.md"]) {
    assert.equal(isUserDoc(file), false, file);
  }
});
