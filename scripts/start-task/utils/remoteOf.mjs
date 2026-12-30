/**
 * Finds the git remote that points to a repository on GitHub.
 *
 * @param   {string} remotes - Output of `git remote -v`.
 * @param   {string} repository - The repository as `<owner>/<name>`.
 * @returns {string} Name of the first remote whose URL ends with the repository, with or without
 *   `.git`; empty when there is none.
 */
export function remoteOf(remotes, repository) {
  for (const line of remotes.split("\n")) {
    const [name, url] = line.trim().split(/\s+/);

    if (!name || !url) continue;

    const path = url.replace(/\.git$/, "").toLowerCase();
    const wanted = repository.toLowerCase();

    if (path.endsWith(`/${wanted}`) || path.endsWith(`:${wanted}`)) return name;
  }

  return "";
}
