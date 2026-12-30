/**
 * Tells whether a file belongs to a skill installed from another repository. Such a skill is a copy
 * that describes any repository, so its paths and commands are not those of this one.
 *
 * @param   {string}   where - Path of the file relative to the repository root, with `/`.
 * @param   {string[]} installed - Names of the skills that `skills-lock.json` lists.
 * @returns {boolean}  `true` when the file is inside `.agents/skills/<name>/` of an installed skill.
 */
export function isInstalledSkill(where, installed) {
  return installed.some((name) => where.startsWith(`.agents/skills/${name}/`));
}
