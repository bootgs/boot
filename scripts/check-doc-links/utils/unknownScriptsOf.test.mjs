import assert from "node:assert/strict";
import { test } from "node:test";
import { unknownScriptsOf } from "./unknownScriptsOf.mjs";

test("accepts the scripts that package.json defines", () => {
  const text = "Run `pnpm run check`.\n\n```bash\npnpm run docs:check-i18n   # translations\n```\n";

  assert.deepEqual(unknownScriptsOf(text, ["check", "docs:check-i18n"]), []);
});

test("reports an unknown script once, in inline code and in a code block", () => {
  const text = "`pnpm run chek` then `pnpm run chek`.\n\n```bash\npnpm run test:e2e\n```\n";

  assert.deepEqual(unknownScriptsOf(text, ["check"]), ["chek", "test:e2e"]);
});

test("drops the punctuation that follows a script name in a sentence", () => {
  assert.deepEqual(
    unknownScriptsOf("Run pnpm run check. Then pnpm run lint: it is fast.", ["check", "lint"]),
    []
  );
});

test("does not take other pnpm commands for scripts", () => {
  assert.deepEqual(unknownScriptsOf("`pnpm test` `pnpm exec vitest run` `pnpm install`", []), []);
});
