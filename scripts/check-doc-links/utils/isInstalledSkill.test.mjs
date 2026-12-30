import assert from "node:assert/strict";
import { test } from "node:test";
import { isInstalledSkill } from "./isInstalledSkill.mjs";

test("a file of an installed skill is recognised at any depth", () => {
  assert.equal(isInstalledSkill(".agents/skills/create-pr/SKILL.md", ["create-pr"]), true);
  assert.equal(
    isInstalledSkill(".agents/skills/create-pr/references/a.md", ["x", "create-pr"]),
    true
  );
});

test("a skill of this repository and other files are not", () => {
  assert.equal(isInstalledSkill(".agents/skills/add-decorator/SKILL.md", ["create-pr"]), false);
  assert.equal(isInstalledSkill("docs/create-pr/SKILL.md", ["create-pr"]), false);
  assert.equal(isInstalledSkill(".agents/skills/create-pr/SKILL.md", []), false);
});

test("a longer name does not count for a shorter one", () => {
  assert.equal(isInstalledSkill(".agents/skills/create-pr-fast/SKILL.md", ["create-pr"]), false);
});
