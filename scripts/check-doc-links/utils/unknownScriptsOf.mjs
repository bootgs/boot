/**
 * Lists the package scripts named after `pnpm run` that `package.json` does not define.
 *
 * @param   {string}   text - The Markdown text.
 * @param   {string[]} scripts - The keys of `scripts` in `package.json`.
 * @returns {string[]} The unknown script names, each one once.
 */
export function unknownScriptsOf(text, scripts) {
  const unknown = new Set();

  for (const match of text.matchAll(/\bpnpm run ([A-Za-z0-9][\w:.-]*)/g)) {
    const name = match[1].replace(/[.:-]+$/, "");

    if (!scripts.includes(name)) unknown.add(name);
  }

  return [...unknown];
}
