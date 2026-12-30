/**
 * Where the tasks of the project are: the repository of the issues, the board (a GitHub Project of
 * the organisation) and the status of the board that an issue gets when work on it starts.
 */
export const PROJECT = { owner: "bootgs", repository: "boot", board: 1, status: "In Progress" };

/**
 * The types of a branch: the types of a commit header (CONTRIBUTING.md → Commit Message Guidelines).
 */
export const TYPES = [
  "feat",
  "fix",
  "docs",
  "style",
  "refactor",
  "perf",
  "test",
  "build",
  "ci",
  "chore"
];

/**
 * The type of a branch that a label of an issue stands for.
 */
export const LABEL_TYPES = {
  "Kind/Bug": "fix",
  "Kind/Documentation": "docs",
  "Kind/Enhancement": "feat",
  "Kind/Feature": "feat",
  "Kind/Security": "fix",
  "Kind/Testing": "test"
};
