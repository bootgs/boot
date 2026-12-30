import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { unseen } from "./unseen.mjs";

let dir;
let state;

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "protocol-hint-"));
  state = join(dir, "state.json");
});

afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

test("every name is new the first time and none the second", () => {
  assert.deepEqual(unseen(state, ["a.md", "b.md"]), ["a.md", "b.md"]);
  assert.deepEqual(unseen(state, ["a.md", "b.md"]), []);
});

test("gives only the names that the file does not hold and keeps the old ones", () => {
  unseen(state, ["a.md"]);

  assert.deepEqual(unseen(state, ["a.md", "c.md", "c.md"]), ["c.md"]);
  assert.deepEqual(JSON.parse(readFileSync(state, "utf8")), ["a.md", "c.md"]);
});

test("no names give nothing and write no file", () => {
  assert.deepEqual(unseen(state, []), []);
  assert.throws(() => readFileSync(state, "utf8"));
});

test("a broken state file counts as empty", () => {
  for (const content of ["not json", '{"a.md": true}']) {
    writeFileSync(state, content);

    assert.deepEqual(unseen(state, ["a.md"]), ["a.md"]);
  }
});
