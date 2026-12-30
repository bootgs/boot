#!/usr/bin/env node
/**
 * Starts the work on a task: an issue of the repository.
 *
 * It checks that the issue is open, makes the branch `<type>/<issue>-<slug>` from the newest
 * `develop` of the GitHub remote (or switches to it when it exists), assigns the issue to the user
 * of `gh`, and sets its status on the board to "In Progress", adding the issue to the board when it
 * is not there. The type is the second argument, or else the one that a `Kind/...` label of the
 * issue stands for.
 *
 * A failure before the branch exists stops the script. A failure of the assignment or of the board
 * is reported and does not: the branch is what the work needs.
 *
 * Usage:
 *   pnpm run task:start <issue> [<type>] [--dry-run]
 *
 * It needs git and the GitHub CLI (`gh`), signed in with the `project` scope for the board.
 */
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { LABEL_TYPES, PROJECT, TYPES } from "./constants/project.mjs";
import { boardItemOf } from "./utils/boardItemOf.mjs";
import { remoteOf } from "./utils/remoteOf.mjs";
import { slugOf } from "./utils/slugOf.mjs";
import { typeOf } from "./utils/typeOf.mjs";

const QUERY = `
  query($owner: String!, $repository: String!, $issue: Int!, $board: Int!) {
    repository(owner: $owner, name: $repository) {
      issue(number: $issue) { id projectItems(first: 20) { nodes { id project { id } } } }
    }
    organization(login: $owner) {
      projectV2(number: $board) {
        id
        field(name: "Status") { ... on ProjectV2SingleSelectField { id options { id name } } }
      }
    }
  }`;
const ADD = `
  mutation($project: ID!, $content: ID!) {
    addProjectV2ItemById(input: { projectId: $project, contentId: $content }) { item { id } }
  }`;
const SET = `
  mutation($project: ID!, $item: ID!, $field: ID!, $option: String!) {
    updateProjectV2ItemFieldValue(
      input: { projectId: $project, itemId: $item, fieldId: $field, value: { singleSelectOptionId: $option } }
    ) { projectV2Item { id } }
  }`;

/**
 * Runs the script.
 *
 * @returns {number} The exit code: 0 when the branch is checked out, 1 when it is not, 2 for wrong
 *   arguments.
 */
function main() {
  const args = process.argv.slice(2).filter((arg) => arg !== "--dry-run");
  const dry = process.argv.includes("--dry-run");
  const number = Number(args[0]);
  const repository = `${PROJECT.owner}/${PROJECT.repository}`;
  const run = (command, list) =>
    execFileSync(command, list, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();

  if (!Number.isInteger(number) || number <= 0 || args.length > 2) {
    console.error("Usage: pnpm run task:start <issue> [<type>] [--dry-run]");

    return 2;
  }

  let issue;

  try {
    issue = JSON.parse(
      run("gh", [
        "issue",
        "view",
        String(number),
        "-R",
        repository,
        "--json",
        "title,state,labels,url"
      ])
    );
  } catch (error) {
    console.error(
      `Cannot read issue #${number} of ${repository}: ${String(error.stderr || error.message).trim()}`
    );

    return 1;
  }

  if (!String(issue.url).includes("/issues/")) {
    console.error(`#${number} is a pull request, not an issue.`);

    return 1;
  }

  if (issue.state !== "OPEN") {
    console.error(
      `Issue #${number} is ${String(issue.state).toLowerCase()}: reopen it or open a new one.`
    );

    return 1;
  }

  const type = typeOf(
    args[1] ?? "",
    issue.labels.map((label) => label.name),
    TYPES,
    LABEL_TYPES
  );

  if (type === "") {
    console.error(
      args[1]
        ? `"${args[1]}" is not a type. Use one of: ${TYPES.join(", ")}.`
        : `No label of issue #${number} stands for a type. Give one of: ${TYPES.join(", ")}.`
    );

    return args[1] ? 2 : 1;
  }

  const slug = slugOf(issue.title, 40);
  const branch = slug === "" ? `${type}/${number}` : `${type}/${number}-${slug}`;
  const remote = remoteOf(run("git", ["remote", "-v"]), repository);

  if (remote === "") {
    console.error(`No git remote points to ${repository}.`);

    return 1;
  }

  let exists = true;

  try {
    run("git", ["rev-parse", "--verify", "--quiet", `refs/heads/${branch}`]);
  } catch {
    exists = false;
  }

  console.log(`Issue #${number}: ${issue.title}`);
  console.log(
    exists ? `Branch ${branch} exists: switch to it.` : `Branch ${branch} from ${remote}/develop.`
  );

  if (dry) {
    console.log(`Dry run: no branch, no assignment, no change on the board ("${PROJECT.status}").`);

    return 0;
  }

  try {
    if (exists) {
      run("git", ["switch", branch]);
    } else {
      run("git", ["fetch", remote, "develop"]);
      run("git", ["switch", "--no-track", "-c", branch, `${remote}/develop`]);
    }
  } catch (error) {
    console.error(`Cannot switch to ${branch}: ${String(error.stderr || error.message).trim()}`);

    return 1;
  }

  const carried = run("git", ["status", "--porcelain"]);

  if (carried !== "") {
    console.log(
      `Note: ${carried.split("\n").length} changed file(s) of the working tree came along. ` +
        "Commit only the files of this task."
    );
  }

  try {
    run("gh", ["issue", "edit", String(number), "-R", repository, "--add-assignee", "@me"]);

    const graphql = (query, fields) =>
      JSON.parse(run("gh", ["api", "graphql", "-f", `query=${query}`, ...fields])).data;
    const item = boardItemOf(
      graphql(QUERY, [
        "-f",
        `owner=${PROJECT.owner}`,
        "-f",
        `repository=${PROJECT.repository}`,
        "-F",
        `issue=${number}`,
        "-F",
        `board=${PROJECT.board}`
      ]),
      PROJECT.status
    );

    if (!item.issueId || !item.projectId || !item.fieldId || !item.optionId) {
      throw new Error(`the board ${PROJECT.board} or its status "${PROJECT.status}" was not found`);
    }

    const itemId =
      item.itemId ||
      graphql(ADD, ["-f", `project=${item.projectId}`, "-f", `content=${item.issueId}`])
        .addProjectV2ItemById.item.id;

    graphql(SET, [
      "-f",
      `project=${item.projectId}`,
      "-f",
      `item=${itemId}`,
      "-f",
      `field=${item.fieldId}`,
      "-f",
      `option=${item.optionId}`
    ]);
    console.log(`Issue #${number} is assigned to you and is "${PROJECT.status}" on the board.`);
  } catch (error) {
    console.error(
      `The branch is ready, but the issue or the board was not updated: ${String(error.stderr || error.message).trim()}`
    );
    console.error(`Set the status of issue #${number} to "${PROJECT.status}" by hand.`);
  }

  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main());
}
