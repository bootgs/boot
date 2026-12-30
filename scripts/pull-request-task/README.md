# pull-request-task

Ties a pull request to its task, an issue of the repository ([Start a task](../../docs/protocols/start-task.md)).

```bash
node scripts/pull-request-task/main.mjs check   # the pull request is based on develop and names an open issue
node scripts/pull-request-task/main.mjs close   # closes the issues that a merged pull request closes
```

A pull request names an issue in its description, with `Closes #12`, `Fixes #12`, `Resolves #12` or `Refs #12`, or
by the number in its branch, such as `fix/12-route-order`. Only a closing keyword closes the issue. The script closes
it because GitHub does so by itself only for a merge into the default branch, `main`, and a change is merged into
`develop`; the board then moves the closed issue to "Done".

Releases (develop → main), the pull request of Release Please and pull requests of bots are left alone.

The [`task` workflow](../../.github/workflows/task.yml) runs `check` as the `linked-issue` job on every pull
request and `close` as the `close-issue` job when a pull request is merged into `develop`. The pull request comes
in the environment: `GITHUB_TOKEN`, `REPO`, `PR_NUMBER`, `PR_BODY`, `PR_AUTHOR`, `BASE_REF`, `HEAD_REF`,
`HEAD_REPO`.
