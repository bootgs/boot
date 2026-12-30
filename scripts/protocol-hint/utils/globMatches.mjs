import { segmentMatches } from "./segmentMatches.mjs";

/**
 * Tells whether a path matches a path pattern of a protocol.
 *
 * The pattern and the path are compared folder by folder. `**` as the last segment matches one or
 * more remaining segments; `**` elsewhere matches zero or more folders; `*` inside a segment matches
 * any number of characters of one name.
 *
 * @param   {string}  glob - The pattern, for example `scripts/**` or `docs/*.md`.
 * @param   {string}  path - Path relative to the repository root, with `/` separators.
 * @returns {boolean} True when the whole path matches.
 */
export function globMatches(glob, path) {
  const [head, ...rest] = glob.split("/");
  const names = path.split("/");

  if (head === "**") {
    if (rest.length === 0) return path !== "";

    return names.some((_, index) => globMatches(rest.join("/"), names.slice(index).join("/")));
  }

  if (path === "" || !segmentMatches(head, names[0])) return false;
  if (rest.length === 0) return names.length === 1;
  if (names.length === 1) return false;

  return globMatches(rest.join("/"), names.slice(1).join("/"));
}
