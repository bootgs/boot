import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { protocolFailures } from "./protocolFailures.mjs";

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

const PROTOCOL = [
  "---",
  "name: Add a thing",
  "description: Steps for a new thing.",
  "trigger: When you add a thing",
  "paths:",
  "  - src/**",
  "---",
  "",
  "# Add a thing",
  "",
  "- [ ] The thing has a test.",
  ""
].join("\n");

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "check-structure-"));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

test("an empty repository has no failures", () => {
  assert.deepEqual(protocolFailures(root), []);
});

test("accepts a protocol with a header, a heading, an item and an index row", () => {
  write("docs/protocols/README.md", "| [Add a thing](add-thing.md) | When you add a thing |\n");
  write("docs/protocols/add-thing.md", PROTOCOL);

  assert.deepEqual(protocolFailures(root), []);
});

test("rejects a protocol without a header", () => {
  write("docs/protocols/README.md", "[Add a thing](add-thing.md)\n");
  write("docs/protocols/add-thing.md", "# Add a thing\n\n- [ ] The thing has a test.\n");

  assert.deepEqual(protocolFailures(root), [
    "docs/protocols/add-thing.md: the YAML header between two --- lines is missing"
  ]);
});

test("rejects each defect of a protocol on its own", () => {
  const cases = [
    [PROTOCOL.replace("trigger: When you add a thing\n", ""), /"trigger" is missing or empty/],
    [PROTOCOL.replace("description: Steps for a new thing.", "description:"), /"description"/],
    [PROTOCOL.replace("paths:", "owner: nobody\npaths:"), /unknown header field "owner"/],
    [PROTOCOL.replace("# Add a thing", "# Add something"), /# heading must be equal/],
    [PROTOCOL.replace("- [ ] The thing has a test.", "- The thing has a test."), /no "- \[ \]"/]
  ];

  write("docs/protocols/README.md", "[Add a thing](add-thing.md)\n");

  for (const [text, expected] of cases) {
    write("docs/protocols/add-thing.md", text);

    const failures = protocolFailures(root);

    assert.equal(failures.length, 1, failures.join("; "));
    assert.match(failures[0], expected);
  }
});

test("rejects a protocol that the index does not link", () => {
  write("docs/protocols/README.md", "No rows yet.\n");
  write("docs/protocols/add-thing.md", PROTOCOL);

  assert.deepEqual(protocolFailures(root), [
    "docs/protocols/add-thing.md: not linked from docs/protocols/README.md"
  ]);
});
