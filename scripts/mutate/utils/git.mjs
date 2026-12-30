import { execFileSync } from "node:child_process";

/**
 * Runs git in a folder and returns its output.
 *
 * @param   {string}   cwd - Absolute path of the folder.
 * @param   {string[]} args - Arguments of the git command.
 * @returns {string}   Standard output.
 */
export function git(cwd, args) {
  return execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
}
