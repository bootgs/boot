/**
 * Tells what is wrong with an issue as the task of a pull request.
 *
 * @param   {number}  number - Number of the issue.
 * @param   {unknown} issue - The issue as the GitHub REST API gives it; `null` when there is none.
 * @returns {string} The problem; empty when the issue is an open issue.
 */
export function issueProblem(number, issue) {
  if (typeof issue !== "object" || issue === null) return `#${number} does not exist`;
  if (issue.pull_request) return `#${number} is a pull request, not an issue`;
  if (issue.state !== "open") return `issue #${number} is closed: reopen it or open a new one`;

  return "";
}
