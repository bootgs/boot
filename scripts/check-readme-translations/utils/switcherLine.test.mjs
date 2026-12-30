import assert from "node:assert/strict";
import { test } from "node:test";
import { switcherLine } from "./switcherLine.mjs";

test("the switcher marks the current language and links the others", () => {
  const english = switcherLine(null);
  const german = switcherLine("de");

  assert.ok(english.startsWith("**English** | [العربية](docs/readme/README.ar.md) | "));
  assert.ok(german.startsWith("[English](../../README.md) | [العربية](README.ar.md) | "));
  assert.ok(german.includes(" | **Deutsch** | "));
  assert.ok(!german.includes("[Deutsch]"));
  assert.equal(english.split(" | ").length, german.split(" | ").length);
});
