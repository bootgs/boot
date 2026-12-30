/**
 * Tells whether a name of a file or folder matches one segment of a path pattern.
 *
 * `*` matches any number of characters; every other character matches itself.
 *
 * @param   {string}  pattern - The segment of the pattern, for example `*.md`.
 * @param   {string}  name - The name, without `/`.
 * @returns {boolean} True when the whole name matches.
 */
export function segmentMatches(pattern, name) {
  const parts = pattern.split("*");

  if (parts.length === 1) return pattern === name;

  const first = parts[0];
  const last = parts[parts.length - 1];

  if (name.length < first.length + last.length) return false;
  if (!name.startsWith(first) || !name.endsWith(last)) return false;

  let from = first.length;
  const end = name.length - last.length;

  for (const part of parts.slice(1, -1)) {
    const at = name.indexOf(part, from);

    if (at === -1 || at + part.length > end) return false;

    from = at + part.length;
  }

  return true;
}
