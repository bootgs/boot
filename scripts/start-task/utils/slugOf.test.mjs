import assert from "node:assert/strict";
import { test } from "node:test";
import { slugOf } from "./slugOf.mjs";

test("puts the words of a title in lower case with - between them", () => {
  assert.equal(
    slugOf("Group decorators into domain packages", 40),
    "group-decorators-into-domain-packages"
  );
  assert.equal(
    slugOf("Typed responses with ResponseEntity, @ResponseBody", 60),
    "typed-responses-with-responseentity-responsebody"
  );
});

test("drops a Conventional Commits prefix", () => {
  assert.equal(slugOf("docs: trademark notice", 40), "trademark-notice");
  assert.equal(slugOf("fix(router)!: route order", 40), "route-order");
});

test("keeps whole words up to the limit", () => {
  assert.equal(slugOf("trademark notice and no-copying rule", 20), "trademark-notice-and");
  assert.equal(slugOf("trademark", 4), "");
});

test("a title without a letter or a digit gives an empty slug", () => {
  assert.equal(slugOf("…", 40), "");
  assert.equal(slugOf("", 40), "");
});
