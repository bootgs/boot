/**
 * Counts `##` and `###` headings outside fenced code blocks.
 *
 * @param {string[]} lines File lines.
 * @returns {{h2: number, h3: number}} Heading counts.
 */
export function countHeadings(lines) {
  let fence = false;
  let h2 = 0;
  let h3 = 0;

  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) {
      fence = !fence;
      continue;
    }
    if (fence) continue;
    if (/^## /.test(line)) h2++;
    else if (/^### /.test(line)) h3++;
  }
  return { h2, h3 };
}
