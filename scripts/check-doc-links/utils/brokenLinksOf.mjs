import { existsSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Lists the relative link targets of a Markdown text that do not resolve to a file.
 *
 * @param   {string}   text - The Markdown text.
 * @param   {string}   dir - Absolute path of the folder that holds the file.
 * @returns {string[]} The broken targets, as written.
 */
export function brokenLinksOf(text, dir) {
  const prose = text.replace(/^(```|~~~)[\s\S]*?^\1.*$/gm, "").replace(/`[^`\n]*`/g, "");
  const broken = [];

  for (const match of prose.matchAll(/\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)) {
    const target = match[1];

    if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("#") || target.startsWith("/"))
      continue;

    const path = decodeURIComponent(target.split("#")[0].split("?")[0]);

    if (path && !existsSync(resolve(dir, path))) broken.push(target);
  }

  return broken;
}
