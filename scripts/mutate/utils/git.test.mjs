import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { git } from "./git.mjs";

let dir;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "mutate-"));
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

test("returns the output of a git command", () => {
  assert.match(git(dir, ["--version"]), /^git version \d/);
});

test("runs the command in the given folder", () => {
  git(dir, ["init", "--quiet"]);

  assert.equal(git(dir, ["rev-parse", "--is-inside-work-tree"]).trim(), "true");
  assert.equal(git(dir, ["ls-files"]), "");
});

test("throws when git fails", () => {
  assert.throws(() => git(dir, ["rev-parse", "--verify", "--quiet", "no-such-ref"]));
});
