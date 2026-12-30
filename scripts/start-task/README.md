# start-task

Starts the work on a task. A task is an open issue of the repository
([Start a task](../../docs/protocols/start-task.md)).

```bash
pnpm run task:start 187            # the type of the branch comes from a Kind/... label of the issue
pnpm run task:start 187 docs       # or is given
pnpm run task:start 187 --dry-run  # says what it would do and changes nothing
```

It makes the branch `<type>/<issue>-<slug>` from the newest `develop` on GitHub, or switches to it when it exists;
assigns the issue to you; and sets the issue to "In Progress" on the
[board](https://github.com/orgs/bootgs/projects/1), adding it to the board when it is not there. The number in the
name of the branch is what the `linked-issue` job reads when the pull request names no issue
([pull-request-task](../pull-request-task/README.md)).

It needs git and the [GitHub CLI](https://cli.github.com/), signed in with the `project` scope
(`gh auth refresh -s project`). The values of the board are in `constants/project.mjs`. A person runs it, or an
assistant when the maintainer asks.
