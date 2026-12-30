---
name: Release
description: Steps that bring develop into main and publish a version.
trigger: When the maintainer asks for a release
commands:
  - gh pr create --base main
enforced-by:
  - CI job checks
  - workflow release-please
---

# Release

- [ ] The maintainer asked for the release.
- [ ] The pull request goes from `develop` into `main` and holds only what was merged into `develop` through pull
      requests.
- [ ] `CHANGELOG.md` and `version` in `package.json` are not edited by hand: after the merge Release Please opens
      a pull request with both, from the headers of the commits.
- [ ] The pull request is merged with a merge commit, not squashed: Release Please reads every commit.
- [ ] The pull request of Release Please is merged by the maintainer; that makes the tag and publishes to npm.
- [ ] `main` is merged back into `develop` after the release, through a pull request, so that `develop` has the
      new `CHANGELOG.md` and version.
