/**
 * Tells whether the checks run for a `Stop` event.
 *
 * @param   {unknown} input - The hook input, as parsed from JSON.
 * @returns {boolean} False when the input is not an object or when `stop_hook_active` is true: the
 *   assistant is then already going on because of a failure, and a second failure must not hold it
 *   again.
 */
export function shouldCheck(input) {
  if (typeof input !== "object" || input === null || Array.isArray(input)) return false;

  return input.stop_hook_active !== true;
}
