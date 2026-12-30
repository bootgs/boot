import assert from "node:assert/strict";
import { test } from "node:test";
import { isRtlWrapper } from "./isRtlWrapper.mjs";

test("recognises the lines of a right-to-left wrapper", () => {
  assert.equal(isRtlWrapper('<div dir="rtl" lang="ar">'), true);
  assert.equal(isRtlWrapper('  <div align="right" dir="rtl">  '), true);
  assert.equal(isRtlWrapper("</div>"), true);
  assert.equal(isRtlWrapper('<div align="center">'), false);
  assert.equal(isRtlWrapper('<div dir="rtl">text</div>'), false);
});
