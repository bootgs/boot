---
name: Start a task
description: Steps that tie a piece of work to an issue on the board before the first edit.
trigger: When the maintainer gives a task, before the first edit
paths:
  - src/**
  - test/**
  - config/**
  - scripts/**
  - docs/**
enforced-by:
  - pnpm run task:start
  - pre-commit hook
  - CI job linked-issue
  - CI job close-issue
---

# Start a task

- [ ] The task is an open issue, written from an [issue template](../../.github/ISSUE_TEMPLATE/): it says what
      changes and how to tell that the work is done.
- [ ] A task whose parts are merged one by one has a sub-issue for each part.
- [ ] The plan of the work is in the issue, not in a file of the repository.
- [ ] The maintainer agreed to the text of a new issue before it was opened.
- [ ] `pnpm run task:start <issue>` made the branch ([start-task](../../scripts/start-task/README.md)): it starts
      from the newest `develop`, carries the number of the issue, and the issue is "In Progress" on the board.
- [ ] The branch serves this issue only; work that belongs to another issue waits for its own branch.
- [ ] The pull request says `Closes #<issue>`, or `Refs #<issue>` when work on the issue remains
      ([Open a pull request](pull-request.md)). The merge into `develop` closes the issue and the board moves it
      to "Done".
