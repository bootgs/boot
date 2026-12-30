/**
 * Reads the numbers of the issues that a pull request names.
 *
 * The description names an issue with a closing keyword (`Closes #12`, `Fixes #12`, `Resolves #12`)
 * or with `Refs #12`; HTML comments, such as the hints of the template, are not read. The branch
 * names one with the number after its type: `docs/12-trademark-notice`.
 *
 * @param   {string} head - Name of the head branch.
 * @param   {string} body - Description of the pull request.
 * @returns {{linked: number[], closing: number[]}} `linked` holds every issue that is named, without
 *   repeats; `closing` holds those named with a closing keyword.
 */
export function issueNumbersOf(head, body) {
  const text = body.replace(/<!--[\s\S]*?-->/g, "");
  const numbers = (pattern) => [...text.matchAll(pattern)].map((match) => Number(match[1]));
  const closing = numbers(/\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?):?[ \t]+#(\d+)\b/gi);
  const refs = numbers(/\brefs?:?[ \t]+#(\d+)\b/gi);
  const branch = /^[a-z]+\/(\d+)(?:-|$)/.exec(head);

  return {
    linked: [...new Set([...closing, ...refs, ...(branch ? [Number(branch[1])] : [])])],
    closing: [...new Set(closing)]
  };
}
