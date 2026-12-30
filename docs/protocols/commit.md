---
name: Commit
description: Steps for a commit that passes the hooks and the CI jobs.
trigger: When the maintainer asks for a commit
commands:
  - git commit
enforced-by:
  - pre-commit hook
  - commit-msg hook
  - CI job commits
  - CI job sign-off
---

# Commit

- [ ] The maintainer asked for the commit.
- [ ] The branch is the branch of the task ([Start a task](start-task.md)): it starts from `develop` and is not
      `develop` or `main`.
- [ ] The header follows [Commit Message Guidelines](../../CONTRIBUTING.md#commit-message-guidelines):
      `<type>(<scope>): <description>`, imperative, no period at the end.
- [ ] The commit is signed off with `git commit -s`
      ([DCO](../../CONTRIBUTING.md#developer-certificate-of-origin)).
- [ ] A commit an assistant wrote carries a `Co-Authored-By:` trailer naming the assistant.
- [ ] `CHANGELOG.md` and `version` in `package.json` are not in the commit; Release Please writes them.
- [ ] Files were added by name, not with `git add -A` or `git add .`, and `git show --stat` lists only the files of
      this change: another session can have unfinished work in the same working tree.
- [ ] No secret, credential or personal data is in the commit.
- [ ] The message does not describe a vulnerability ([SECURITY.md](../../SECURITY.md)).
