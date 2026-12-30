---
name: Change a check
description: Steps for a change to a check, to its configuration or to a CI workflow.
trigger: When you change a file that configures a check
paths:
  - lefthook.yml
  - knip.jsonc
  - eslint.config.js
  - config/eslint/**
  - scripts/code-health/**
  - .github/workflows/**
  - .claude/settings.json
enforced-by:
  - CI job workflows
---

# Change a check

- [ ] The change does not remove a check, narrow it or make it optional; when it does, the change says why the
      cause cannot be fixed instead ([REVIEW.md](../../REVIEW.md)).
- [ ] A new entry in a list of exceptions has its reason in a comment next to it.
- [ ] A check in `lefthook.yml` has the same `glob` in `pre-commit` and in `changed`, and a check that must hold
      for every change also runs in `pnpm run check` and in CI.
- [ ] An action in a workflow is pinned to a commit, a job declares only the permissions it needs, and text that
      an author of a pull request wrote reaches a script as a variable, not as a part of a command.
- [ ] A workflow that runs on `pull_request_target` does not check out or run the code of the pull request.
- [ ] `actionlint` passed for a changed workflow, or the report says that it was not run.
- [ ] The report names a new CI job that must pass, so that the maintainer adds it to the ruleset of the branch.
