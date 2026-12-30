import assert from "node:assert/strict";
import { test } from "node:test";
import { exemptionOf } from "./exemptionOf.mjs";

const PULL = {
  base: "develop",
  head: "docs/187-trademark-notice",
  headRepository: "bootgs/boot",
  repository: "bootgs/boot",
  author: "someone"
};

test("a pull request of a person into develop needs a task", () => {
  assert.equal(exemptionOf(PULL), "");
  assert.equal(exemptionOf({ ...PULL, base: "main" }), "");
});

test("a release, the pull request of Release Please and a bot need none", () => {
  assert.match(exemptionOf({ ...PULL, base: "main", head: "develop" }), /release/);
  assert.match(
    exemptionOf({ ...PULL, base: "main", head: "release-please--branches--main" }),
    /Release Please/
  );
  assert.match(exemptionOf({ ...PULL, author: "dependabot[bot]" }), /dependabot\[bot\]/);
});

test("a branch of a fork with the name of a release branch needs a task", () => {
  const fork = { ...PULL, headRepository: "someone/boot" };

  assert.equal(exemptionOf({ ...fork, base: "main", head: "develop" }), "");
  assert.equal(exemptionOf({ ...fork, head: "release-please--branches--main" }), "");
});

test("a login that only looks like a bot needs a task", () => {
  assert.equal(exemptionOf({ ...PULL, author: "dependabot" }), "");
  assert.equal(exemptionOf({ ...PULL, author: "my-dependabot[bot]x" }), "");
});
