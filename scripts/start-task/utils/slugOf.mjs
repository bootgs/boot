/**
 * Makes the part of a branch name that says what an issue is about.
 *
 * A Conventional Commits prefix of the title (`docs: `, `fix(router)!: `) is dropped, the rest is
 * put in lower case with `-` between the words, and whole words are kept up to the limit.
 *
 * @param   {string} title - Title of the issue.
 * @param   {number} limit - The most characters of the result.
 * @returns {string} The slug, of `a-z`, `0-9` and `-`; empty when the title has no such character.
 */
export function slugOf(title, limit) {
  const words = title
    .replace(/^[a-z]+(\([^)]*\))?!?:\s*/i, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word !== "");
  const kept = [];

  for (const word of words) {
    if ([...kept, word].join("-").length > limit) break;

    kept.push(word);
  }

  return kept.join("-");
}
