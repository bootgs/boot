/**
 * Reads from an answer of the GitHub GraphQL API what is needed to set the status of an issue on
 * the board.
 *
 * @param   {unknown} data - The `data` of the answer to the query in `main.mjs`.
 * @param   {string}  status - Name of the status to set, for example `In Progress`.
 * @returns {{issueId: string, projectId: string, itemId: string, fieldId: string, optionId: string}}
 *   The ids of the issue, of the board, of the card of the issue on that board, of the status field
 *   and of the option with the given name. An id that the answer does not hold is an empty string.
 */
export function boardItemOf(data, status) {
  const issue = data?.repository?.issue;
  const project = data?.organization?.projectV2;
  const items = Array.isArray(issue?.projectItems?.nodes) ? issue.projectItems.nodes : [];
  const options = Array.isArray(project?.field?.options) ? project.field.options : [];
  const projectId = typeof project?.id === "string" ? project.id : "";

  return {
    issueId: typeof issue?.id === "string" ? issue.id : "",
    projectId,
    itemId: (projectId && items.find((item) => item?.project?.id === projectId)?.id) || "",
    fieldId: typeof project?.field?.id === "string" ? project.field.id : "",
    optionId: options.find((option) => option?.name === status)?.id ?? ""
  };
}
