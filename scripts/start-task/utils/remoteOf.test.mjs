import assert from "node:assert/strict";
import { test } from "node:test";
import { remoteOf } from "./remoteOf.mjs";

const REMOTES = [
  "fork\tgit@github.com:someone/boot.git (fetch)",
  "fork\tgit@github.com:someone/boot.git (push)",
  "github\tgit@github.com:bootgs/boot.git (fetch)",
  "github\tgit@github.com:bootgs/boot.git (push)"
].join("\n");

test("finds the remote of the repository, over SSH and over HTTPS", () => {
  assert.equal(remoteOf(REMOTES, "bootgs/boot"), "github");
  assert.equal(remoteOf("origin\thttps://github.com/BootGS/boot (fetch)", "bootgs/boot"), "origin");
});

test("gives nothing when no remote points to the repository", () => {
  assert.equal(remoteOf(REMOTES, "bootgs/other"), "");
  assert.equal(remoteOf("origin\tgit@github.com:bootgs/reboot.git (fetch)", "bootgs/boot"), "");
  assert.equal(remoteOf("", "bootgs/boot"), "");
});
