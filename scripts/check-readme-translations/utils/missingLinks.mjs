import { existsSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Lists relative link targets that do not exist, outside fenced code blocks.
 *
 * Markdown links and `href`/`src`/`srcset` attributes are checked; absolute
 * URLs, `mailto:` links and same-file `#anchors` are skipped.
 *
 * @param {string[]} lines File lines.
 * @param {string} dir Absolute folder of the file.
 * @returns {string[]} Missing link targets as written in the file.
 */
export function missingLinks(lines, dir) {
  const missing = [];
  let fence = false;

  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) {
      fence = !fence;
      continue;
    }
    if (fence) continue;

    const targets = [
      ...[...line.matchAll(/\]\(([^)\s]+)/g)].map((match) => match[1]),
      ...[...line.matchAll(/\b(?:href|src)="([^"]+)"/g)].map((match) => match[1]),
      ...[...line.matchAll(/\bsrcset="([^"]+)"/g)].flatMap((match) =>
        match[1].split(",").map((entry) => entry.trim().split(/\s+/)[0])
      )
    ];

    for (const target of targets) {
      if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(target)) continue;

      const path = decodeURIComponent(target.split("#")[0]);

      if (!existsSync(resolve(dir, path))) missing.push(target);
    }
  }
  return missing;
}
