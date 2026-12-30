import assert from "node:assert/strict";
import { test } from "node:test";
import { linkTo } from "./linkTo.mjs";

test("links a README from the root and from the translations folder", () => {
  assert.equal(linkTo("uk", null), "docs/readme/README.uk.md");
  assert.equal(linkTo(null, null), "README.md");
  assert.equal(linkTo("uk", "de"), "README.uk.md");
  assert.equal(linkTo(null, "de"), "../../README.md");
});
