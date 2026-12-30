/**
 * Picks the rules to run.
 *
 * @param   {Array<{id: string}>} rules - Every rule, in the order they run.
 * @param   {string[]} ids - The ids asked for; an empty list asks for every rule.
 * @returns {Array<{id: string}>} The rules asked for, in the order of `rules`.
 * @throws  {Error} When an id names no rule; the message lists the ids that exist.
 */
export function selectRules(rules, ids) {
  if (ids.length === 0) return rules;

  const unknown = ids.filter((id) => !rules.some((rule) => rule.id === id));

  if (unknown.length > 0) {
    throw new Error(
      `unknown rule: ${unknown.join(", ")}; the rules are: ${rules.map((rule) => rule.id).join(", ")}`
    );
  }

  return rules.filter((rule) => ids.includes(rule.id));
}
