import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { countHold } from "./countHold.mjs";

let folder;
let state;

beforeEach(() => {
  folder = mkdtempSync(join(tmpdir(), "stop-check-"));
  state = join(folder, "state");
});

afterEach(() => {
  rmSync(folder, { recursive: true, force: true });
});

test("counts from one and keeps the count in the file", () => {
  assert.equal(countHold(state), 1);
  assert.equal(countHold(state), 2);
  assert.equal(countHold(state), 3);
  assert.equal(readFileSync(state, "utf8"), "3");
});

test("a file that holds no count starts from one again", () => {
  for (const text of ["", "many", "-2", "1.5"]) {
    writeFileSync(state, text);

    assert.equal(countHold(state), 1, JSON.stringify(text));
  }
});
