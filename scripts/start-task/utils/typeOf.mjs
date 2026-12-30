/**
 * Chooses the type of a branch: the one that was given, or else the one a label of the issue stands
 * for.
 *
 * @param   {string}   given - The type from the command line; empty when none was given.
 * @param   {string[]} labels - Names of the labels of the issue.
 * @param   {string[]} types - The types a branch can have.
 * @param   {Record<string, string>} labelTypes - The type that a label stands for.
 * @returns {string} The type; empty when the given type is not one of `types`, or when none was
 *   given and no label stands for a type.
 */
export function typeOf(given, labels, types, labelTypes) {
  if (given !== "") return types.includes(given) ? given : "";

  for (const label of labels) {
    if (Object.hasOwn(labelTypes, label) && types.includes(labelTypes[label]))
      return labelTypes[label];
  }

  return "";
}
