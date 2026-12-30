import assert from "node:assert/strict";
import { test } from "node:test";
import { typeOf } from "./typeOf.mjs";

const TYPES = ["feat", "fix", "docs"];
const LABEL_TYPES = { "Kind/Bug": "fix", "Kind/Documentation": "docs", "Kind/Other": "other" };

test("takes the given type before a label", () => {
  assert.equal(typeOf("feat", ["Kind/Bug"], TYPES, LABEL_TYPES), "feat");
});

test("takes the type of the first label that stands for one", () => {
  assert.equal(
    typeOf("", ["Priority/High", "Kind/Documentation", "Kind/Bug"], TYPES, LABEL_TYPES),
    "docs"
  );
});

test("gives nothing for an unknown type, for no label and for a label of an unknown type", () => {
  assert.equal(typeOf("feature", ["Kind/Bug"], TYPES, LABEL_TYPES), "");
  assert.equal(typeOf("", ["Priority/High"], TYPES, LABEL_TYPES), "");
  assert.equal(typeOf("", ["Kind/Other"], TYPES, LABEL_TYPES), "");
  assert.equal(typeOf("", ["toString"], TYPES, LABEL_TYPES), "");
});
