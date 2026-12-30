/**
 * Tells whether the checks run for a `Stop` event.
 *
 * @param   {unknown} input - The hook input, as parsed from JSON.
 * @returns {boolean} False when the input is not an object: the hook then knows nothing about the
 *   session and lets the assistant finish.
 */
export function shouldCheck(input) {
  return typeof input === "object" && input !== null && !Array.isArray(input);
}
