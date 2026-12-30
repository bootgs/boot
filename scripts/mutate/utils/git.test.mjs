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

test("works on the repository of the folder inside a git hook of another repository", () => {
  const before = { dir: process.env.GIT_DIR, index: process.env.GIT_INDEX_FILE };

  process.env.GIT_DIR = join(dir, "no-such-repository");
  process.env.GIT_INDEX_FILE = join(dir, "no-such-index");

  try {
    git(dir, ["init", "--quiet"]);

    assert.equal(git(dir, ["rev-parse", "--absolute-git-dir"]).trim().endsWith("/.git"), true);
    assert.equal(git(dir, ["ls-files"]), "");
  } finally {
    for (const [name, value] of [
      ["GIT_DIR", before.dir],
      ["GIT_INDEX_FILE", before.index]
    ]) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
});

test("throws when git fails", () => {
  assert.throws(() => git(dir, ["rev-parse", "--verify", "--quiet", "no-such-ref"]));
});
