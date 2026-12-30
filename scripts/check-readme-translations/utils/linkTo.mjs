import { fileName } from "./fileName.mjs";

/**
 * Returns the link to a language's README as written in the README of `from`.
 *
 * @param {string | null} code Language code of the link target, or null for English.
 * @param {string | null} from Language code of the file holding the link.
 * @returns {string} Relative link.
 */
export function linkTo(code, from) {
  if (from === null) return fileName(code);

  return code ? `README.${code}.md` : "../../README.md";
}
