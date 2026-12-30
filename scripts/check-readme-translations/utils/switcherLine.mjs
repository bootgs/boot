import { LANGUAGES } from "../constants/languages.mjs";
import { linkTo } from "./linkTo.mjs";

/**
 * Builds the expected switcher line for the given current language.
 *
 * @param {string | null} current Language code of the file being checked.
 * @returns {string} The switcher line.
 */
export function switcherLine(current) {
  return LANGUAGES.map(({ code, label }) =>
    code === current ? `**${label}**` : `[${label}](${linkTo(code, current)})`
  ).join(" | ");
}
