/**
 * Folder of the translations, relative to the repository root.
 */
const TRANSLATIONS_DIR = "docs/readme";

/**
 * Returns the README path for a language code, relative to the repository root.
 *
 * @param {string | null} code Language code, or null for English.
 * @returns {string} `README.md` or `docs/readme/README.<code>.md`.
 */
export function fileName(code) {
  return code ? `${TRANSLATIONS_DIR}/README.${code}.md` : "README.md";
}
