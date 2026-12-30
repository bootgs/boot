/**
 * Tells whether a line only opens or closes a right-to-left wrapper block.
 *
 * @param {string} line File line.
 * @returns {boolean} True for `<div dir="rtl" ...>` and `</div>` lines.
 */
export function isRtlWrapper(line) {
  const trimmed = line.trim();

  return /^<div\b[^>]*\bdir="rtl"[^>]*>$/.test(trimmed) || trimmed === "</div>";
}
