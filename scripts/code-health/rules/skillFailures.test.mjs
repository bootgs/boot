import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { skillFailures } from "./skillFailures.mjs";

const SKILL = "---\nname: a\ndescription: Used when A.\n---\n\n# A\n";

let root;

/**
 * Writes a file of the fixture repository, with its folders.
 *
 * @param {string} path - Path relative to the fixture root.
 * @param {string} [text] - Content of the file.
 */
function write(path, text = "") {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
}

/**
 * Links `.claude/skills/<name>` of the fixture repository to the skill of that name.
 *
 * @param {string} name - Name of the skill.
 */
function link(name) {
  mkdirSync(join(root, ".claude", "skills"), { recursive: true });
  symlinkSync(`../../.agents/skills/${name}`, join(root, ".claude", "skills", name));
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "code-health-"));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

test("a repository without skills has no failures", () => {
  assert.deepEqual(skillFailures(root), []);
});

test("accepts a skill with a header and a link from .claude/skills", () => {
  write(".agents/skills/a/SKILL.md", SKILL);
  link("a");

  assert.deepEqual(skillFailures(root), []);
});

test("rejects a skill kept in .claude/skills only", () => {
  write(".claude/skills/a/SKILL.md", SKILL);

  assert.deepEqual(skillFailures(root), [".claude/skills/a: no skill .agents/skills/a/"]);
});

test("rejects a missing link and a copy in place of the link", () => {
  write(".agents/skills/a/SKILL.md", SKILL);

  assert.deepEqual(skillFailures(root), [
    ".claude/skills/a: must be a link to ../../.agents/skills/a"
  ]);

  write(".claude/skills/a/SKILL.md", SKILL);

  assert.deepEqual(skillFailures(root), [
    ".claude/skills/a: must be a link to ../../.agents/skills/a"
  ]);
});

test("rejects a skill folder without SKILL.md and one without a header", () => {
  write(".agents/skills/a/notes.md");
  write(".agents/skills/b/SKILL.md", "# B\n");
  link("a");
  link("b");

  assert.deepEqual(skillFailures(root), [
    ".agents/skills/a/SKILL.md: missing",
    ".agents/skills/b/SKILL.md: no header between --- lines"
  ]);
});

test("rejects a name that differs from the folder and a missing description", () => {
  write(".agents/skills/b/SKILL.md", "---\nname: a\ndescription:\n---\n");
  link("b");

  assert.deepEqual(skillFailures(root), [
    '.agents/skills/b/SKILL.md: header needs "name: b"',
    ".agents/skills/b/SKILL.md: header needs a description"
  ]);
});

test("accepts an installed skill that the formatter skips", () => {
  write(".agents/skills/a/SKILL.md", SKILL);
  link("a");
  write("skills-lock.json", JSON.stringify({ version: 2, skills: { a: {} } }));
  write(".prettierignore", "dist/\n.agents/skills/a/\n");

  assert.deepEqual(skillFailures(root), []);
});

test("rejects a skill of the lock file that is absent or formatted here", () => {
  write(".agents/skills/a/SKILL.md", SKILL);
  link("a");
  write("skills-lock.json", JSON.stringify({ version: 2, skills: { a: {}, b: {} } }));
  write(".prettierignore", ".agents/skills/b/\n");

  assert.deepEqual(skillFailures(root), [
    ".prettierignore: needs the line .agents/skills/a/, an installed skill",
    "skills-lock.json: lists b, which is not in .agents/skills/"
  ]);
});

test("ignores files next to the skill folders", () => {
  write(".agents/skills/README.md", "# Skills\n");
  write(".agents/skills/a/SKILL.md", SKILL);
  link("a");

  assert.deepEqual(skillFailures(root), []);
});
