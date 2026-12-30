import { execFileSync } from "node:child_process";

const LOCATION = [
  "GIT_DIR",
  "GIT_WORK_TREE",
  "GIT_INDEX_FILE",
  "GIT_PREFIX",
  "GIT_COMMON_DIR",
  "GIT_OBJECT_DIRECTORY"
];

/**
 * Runs git in a folder and returns its output.
 *
 * The variables with which git tells a hook where its repository is are not passed on: with them
 * git would work on that repository and not on the one of the folder.
 *
 * @param   {string}   cwd - Absolute path of the folder.
 * @param   {string[]} args - Arguments of the git command.
 * @returns {string}   Standard output.
 */
export function git(cwd, args) {
  const env = Object.fromEntries(
    Object.entries(process.env).filter(([name]) => !LOCATION.includes(name))
  );

  return execFileSync("git", args, { cwd, env, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
}
