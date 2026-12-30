---
name: Add a dependency
description: Steps for adding or upgrading a package.
trigger: Before you add or upgrade a package in package.json
paths:
  - package.json
  - pnpm-lock.yaml
  - pnpm-workspace.yaml
enforced-by:
  - CI step audit
  - CI step licences
---

# Add a dependency

- [ ] A few lines of our own code would not do the same job.
- [ ] The package meets [Dependencies](../../CONTRIBUTING.md#dependencies): open source, maintained, no known high
      or critical vulnerability.
- [ ] A runtime dependency uses a licence on the CI allow-list.
- [ ] It was installed with pnpm, and `package.json` and `pnpm-lock.yaml` change together.
- [ ] `pnpm audit` reports nothing new.
- [ ] A major upgrade is one package for each change.
- [ ] The reason for the dependency is in the pull request.
