const BOTS = ["dependabot[bot]", "github-actions[bot]", "release-please[bot]"];

/**
 * Tells why a pull request needs no task of its own, if it needs none.
 *
 * @param   {{base: string, head: string, headRepository: string, repository: string, author: string}} pull -
 *   The base and the head branch of the pull request, the repository of the head branch and the
 *   repository of the pull request as `<owner>/<name>`, and the login of the author.
 * @returns {string} The reason; empty when the pull request needs a task.
 */
export function exemptionOf(pull) {
  if (BOTS.includes(pull.author)) return `it was opened by ${pull.author}`;

  if (pull.headRepository !== pull.repository) return "";

  if (pull.base === "main" && pull.head === "develop") {
    return "it is a release (develop → main): its changes had their tasks when they entered develop";
  }

  if (pull.head.startsWith("release-please--"))
    return "it is the release pull request of Release Please";

  return "";
}
