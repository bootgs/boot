/**
 * Reads the numbers of the issues that a pull request names.
 *
 * The description names an issue with a closing keyword (`Closes #12`, `Fixes #12`, `Resolves #12`)
 * or with `Refs #12`; HTML comments, such as the hints of the template, are not read, and a comment
 * that is not closed hides the rest of the description, as it does on GitHub. The branch
 * names one with the number after its type: `docs/12-trademark-notice`.
 *
 * @param   {string} head - Name of the head branch.
 * @param   {string} body - Description of the pull request.
 * @returns {{linked: number[], closing: number[]}} `linked` holds every issue that is named, without
 *   repeats; `closing` holds those named with a closing keyword.
 */
export function issueNumbersOf(head, body) {
  let text = "";
  let rest = body;

  while (rest !== "") {
    const open = rest.indexOf("<!--");
    const close = open === -1 ? -1 : rest.indexOf("-->", open + 4);

    text += open === -1 ? rest : rest.slice(0, open);
    rest = close === -1 ? "" : rest.slice(close + 3);
  }

  const numbers = (pattern) => [...text.matchAll(pattern)].map((match) => Number(match[1]));
  const closing = numbers(/\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?):?[ \t]+#(\d+)\b/gi);
  const refs = numbers(/\brefs?:?[ \t]+#(\d+)\b/gi);
  const branch = /^[a-z]+\/(\d+)(?:-|$)/.exec(head);

  return {
    linked: [...new Set([...closing, ...refs, ...(branch ? [Number(branch[1])] : [])])],
    closing: [...new Set(closing)]
  };
}
