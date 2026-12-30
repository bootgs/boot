#!/usr/bin/env node
/**
 * Ties a pull request to its task: an issue of the repository.
 *
 * `check` fails when a pull request of a person is not based on `develop`, names no issue, or names
 * one that does not exist, is a pull request or is closed. The issue is named in the description
 * (`Closes #12`, `Refs #12`) or by the number in the branch (`docs/12-trademark-notice`).
 *
 * `close` runs when a pull request was merged into `develop`: it closes every open issue that the
 * description names with a closing keyword and leaves a comment that says which pull request did
 * it. GitHub closes an issue by itself only for a merge into the default branch, which is `main`.
 *
 * Releases (develop → main), the pull request of Release Please and pull requests of bots are left
 * alone by both.
 *
 * Usage (see `.github/workflows/task.yml`), with the pull request in the environment:
 *   node scripts/pull-request-task/main.mjs check
 *   node scripts/pull-request-task/main.mjs close
 *
 * Environment: GITHUB_TOKEN, REPO (`<owner>/<name>`), PR_NUMBER, PR_BODY, PR_AUTHOR, BASE_REF,
 * HEAD_REF, HEAD_REPO.
 */
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { exemptionOf } from "./utils/exemptionOf.mjs";
import { issueNumbersOf } from "./utils/issueNumbersOf.mjs";
import { issueProblem } from "./utils/issueProblem.mjs";
import { request } from "./utils/request.mjs";

/**
 * Runs the script.
 *
 * @returns {Promise<number>} The exit code: 1 when the check fails or an issue cannot be closed, 2
 *   for a wrong argument or a missing variable, otherwise 0.
 */
async function main() {
  const mode = process.argv[2];
  const env = process.env;
  const missing = ["GITHUB_TOKEN", "REPO", "PR_NUMBER", "BASE_REF", "HEAD_REF"].filter(
    (name) => !env[name]
  );

  if ((mode !== "check" && mode !== "close") || missing.length > 0) {
    console.error("Usage: node scripts/pull-request-task/main.mjs check | close");
    if (missing.length > 0) console.error(`Missing in the environment: ${missing.join(", ")}`);

    return 2;
  }

  const exemption = exemptionOf({
    base: env.BASE_REF,
    head: env.HEAD_REF,
    headRepository: env.HEAD_REPO ?? "",
    repository: env.REPO,
    author: env.PR_AUTHOR ?? ""
  });

  if (exemption !== "") {
    console.log(`Pull request #${env.PR_NUMBER} needs no task: ${exemption}.`);

    return 0;
  }

  const numbers = issueNumbersOf(env.HEAD_REF, env.PR_BODY ?? "");
  const issueOf = (number) =>
    request(fetch, env.GITHUB_TOKEN, "GET", `/repos/${env.REPO}/issues/${number}`);

  if (mode === "close") {
    let failed = 0;

    for (const number of numbers.closing) {
      try {
        if (issueProblem(number, await issueOf(number)) !== "") {
          console.log(`skip  #${number}: not an open issue`);
          continue;
        }

        await request(
          fetch,
          env.GITHUB_TOKEN,
          "POST",
          `/repos/${env.REPO}/issues/${number}/comments`,
          {
            body: `Closed by #${env.PR_NUMBER}, merged into \`${env.BASE_REF}\`.`
          }
        );
        await request(fetch, env.GITHUB_TOKEN, "PATCH", `/repos/${env.REPO}/issues/${number}`, {
          state: "closed",
          state_reason: "completed"
        });
        console.log(`ok    #${number} closed`);
      } catch (error) {
        console.error(`FAIL  #${number}: ${error.message}`);
        failed += 1;
      }
    }

    if (numbers.closing.length === 0) console.log("The description closes no issue.");

    return failed > 0 ? 1 : 0;
  }

  const problems = [];

  if (env.BASE_REF !== "develop") {
    problems.push(
      `the base branch is "${env.BASE_REF}": a change goes into develop (gh pr edit --base develop)`
    );
  }

  if (numbers.linked.length === 0) {
    problems.push(
      'no issue is named: write "Closes #<issue>" in the description, or "Refs #<issue>" when work remains'
    );
  }

  for (const number of numbers.linked) {
    const problem = issueProblem(number, await issueOf(number));

    if (problem !== "") problems.push(problem);
  }

  if (problems.length > 0) {
    console.error(`Pull request #${env.PR_NUMBER} is not tied to a task:`);
    for (const problem of problems) console.error(`  - ${problem}`);
    console.error("See docs/protocols/start-task.md.");

    return 1;
  }

  console.log(
    `Pull request #${env.PR_NUMBER} is tied to ${numbers.linked.map((number) => `#${number}`).join(", ")}.`
  );

  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(await main());
}
