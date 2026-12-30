import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, test } from "node:test";
import { missingPathsOf } from "./missingPathsOf.mjs";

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

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "check-doc-links-"));
  write("docs/design.md");
  write("docs/guide/My Page.md");
  write("src/service/Router.ts");
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

test("accepts a named path that exists, as a file or as a folder", () => {
  const text =
    "See `src/service/Router.ts`, `src/service/`, `src/service` and `docs/design.md#top`.";

  assert.deepEqual(missingPathsOf(text, root), []);
});

test("reports a named path that does not exist", () => {
  const text = "See `src/service/Gone.ts` and `.github/workflows/ci.yml`.";

  assert.deepEqual(missingPathsOf(text, root), ["src/service/Gone.ts", ".github/workflows/ci.yml"]);
});

test("skips patterns, placeholders, commands and names outside the top-level folders", () => {
  const text = [
    "`scripts/<name>/` `src/**` `src/...` `test/{unit,integration}/` `docs/readme/README.<lang>.md`",
    "`node scripts/gone/gone.mjs` `dist/index.js` `package.json` `Router.ts` `source/x.ts`"
  ].join("\n");

  assert.deepEqual(missingPathsOf(text, root), []);
});

test("does not check paths inside a code block", () => {
  assert.deepEqual(missingPathsOf("```bash\ncat `src/gone.ts`\n```\n", root), []);
});
