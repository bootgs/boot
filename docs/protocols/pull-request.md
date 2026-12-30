---
name: Open a pull request
description: Steps for a pull request that can be merged into develop.
trigger: When the maintainer asks for a pull request
enforced-by:
  - CI job checks
  - CI job commits
  - CI job sign-off
  - CodeQL
---

# Open a pull request

- [ ] The maintainer asked for the pull request.
- [ ] Every commit followed the [Commit](commit.md) protocol.
- [ ] The base branch is `develop`.
- [ ] The title is a Conventional Commits header.
- [ ] The body follows [the template](../../.github/pull_request_template.md): every section is filled in, and a
      box is ticked only when it is true.
- [ ] The box about reviewing every line stays empty until the human author has reviewed the change.
- [ ] "Notes for reviewers" names what was not verified.
- [ ] A new dependency has its reason in the body ([Add a dependency](add-dependency.md)).
- [ ] All required checks pass before a merge; merge only when the maintainer asks.
