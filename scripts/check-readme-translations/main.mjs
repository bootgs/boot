#!/usr/bin/env node
/**
 * Checks that README translations stay in sync with README.md.
 *
 * For every language in LANGUAGES it verifies that docs/readme/README.<code>.md
 * exists, contains the exact language switcher line, has the same number of
 * `##` and `###` headings as README.md, and that its translation note names the
 * current package.json version. README.md itself must carry the switcher too.
 *
 * README.md (English) stays in the repository root and links the translations
 * as `docs/readme/README.<code>.md`. Inside docs/readme/ a translation links the
 * other translations as `README.<code>.md` and English as `../../README.md`.
 * Every relative link in a README must resolve to an existing file, so a
 * repository-root path not rewritten for docs/readme/ is caught.
 *
 * A right-to-left translation wraps its prose in `<div dir="rtl" ...>` blocks.
 * Those wrapper lines are skipped when looking for the note, and the headings
 * inside them still count, since they stay `##`/`###` lines of their own.
 *
 * Usage: pnpm run docs:check-i18n
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { countHeadings } from "./utils/countHeadings.mjs";
import { fileName } from "./utils/fileName.mjs";
import { isRtlWrapper } from "./utils/isRtlWrapper.mjs";
import { LANGUAGES } from "./constants/languages.mjs";
import { missingLinks } from "./utils/missingLinks.mjs";
import { switcherLine } from "./utils/switcherLine.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

/**
 * Runs the script.
 *
 * @returns {number} The exit code.
 */
function main() {
  const version = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).version;
  const errors = [];

  const sourceLines = readFileSync(join(ROOT, "README.md"), "utf8").split(/\r?\n/);
  const source = countHeadings(sourceLines);

  if (!sourceLines.includes(switcherLine(null))) {
    errors.push("README.md: language switcher line is missing or differs");
  }

  for (const target of missingLinks(sourceLines, ROOT)) {
    errors.push(`README.md: link target ${target} does not exist`);
  }

  for (const { code } of LANGUAGES.filter((language) => language.code)) {
    const name = fileName(code);
    const path = join(ROOT, name);

    if (!existsSync(path)) {
      errors.push(`${name}: file is missing`);
      continue;
    }

    const lines = readFileSync(path, "utf8").split(/\r?\n/);

    for (const target of missingLinks(lines, dirname(path))) {
      errors.push(`${name}: link target ${target} does not exist`);
    }

    const switcherIndex = lines.indexOf(switcherLine(code));

    if (switcherIndex === -1) {
      errors.push(`${name}: language switcher line is missing or differs`);
    } else {
      let index = switcherIndex + 1;

      while (index < lines.length && (lines[index].trim() === "" || isRtlWrapper(lines[index]))) {
        index++;
      }

      const note = [];

      while (index < lines.length && lines[index].startsWith(">")) note.push(lines[index++]);

      const found = note.join(" ").match(/\b\d+\.\d+\.\d+(?:-[\w.]+)?\b/);

      if (!note.length) {
        errors.push(`${name}: translation note (blockquote right after the switcher) is missing`);
      } else if (!found) {
        errors.push(`${name}: translation note does not mention a version`);
      } else if (found[0] !== version) {
        errors.push(`${name}: translation note says ${found[0]}, package.json is ${version}`);
      }
    }

    const counts = countHeadings(lines);

    if (counts.h2 !== source.h2 || counts.h3 !== source.h3) {
      errors.push(
        `${name}: headings ##=${counts.h2} ###=${counts.h3}, README.md has ##=${source.h2} ###=${source.h3}`
      );
    }
  }

  if (errors.length) {
    console.error("README translation check failed:");
    for (const error of errors) console.error(`  - ${error}`);

    return 1;
  }
  console.log(
    `README translations OK: ${LANGUAGES.length - 1} languages, version ${version}, ##=${source.h2} ###=${source.h3}`
  );

  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
