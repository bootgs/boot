import { sep } from "node:path";

/**
 * Documents about a project that uses the library; paths relative to the repository root.
 */
const USER_DOCS = ["README.md", "docs/readme/", "docs/guide/"];

/**
 * Tells whether a document describes a project that uses the library.
 *
 * @param   {string}  file - Path of the document, relative to the repository root.
 * @returns {boolean} True when the names in the document are not names of this repository.
 */
export function isUserDoc(file) {
  const path = file.split(sep).join("/");

  return USER_DOCS.some((entry) => (entry.endsWith("/") ? path.startsWith(entry) : path === entry));
}
