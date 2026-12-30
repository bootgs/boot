import { existsSync, readdirSync, readFileSync, realpathSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * Checks the skills of the repository: every folder in `.agents/skills/` has a `SKILL.md` whose
 * header gives the folder name as `name` and a `description`; `.claude/skills/<name>` leads to that
 * folder, so that every assistant reads one copy; and a skill that `skills-lock.json` lists is
 * present and is not formatted here.
 *
 * @param   {string}   root - Absolute path of the repository root.
 * @returns {string[]} The failures found; empty when the rule holds.
 */
export function skillFailures(root) {
  const failures = [];
  const skills = join(root, ".agents", "skills");
  const links = join(root, ".claude", "skills");
  const lockPath = join(root, "skills-lock.json");
  const names = existsSync(skills)
    ? readdirSync(skills).filter(
        (name) => !name.startsWith(".") && statSync(join(skills, name)).isDirectory()
      )
    : [];

  for (const name of names) {
    const where = `.agents/skills/${name}/SKILL.md`;
    const link = join(links, name);

    if (!existsSync(link) || realpathSync(link) !== realpathSync(join(skills, name))) {
      failures.push(`.claude/skills/${name}: must be a link to ../../.agents/skills/${name}`);
    }

    if (!existsSync(join(skills, name, "SKILL.md"))) {
      failures.push(`${where}: missing`);
      continue;
    }

    const header = /^---\n([\s\S]*?)\n---\n/.exec(
      readFileSync(join(skills, name, "SKILL.md"), "utf8")
    );

    if (!header) {
      failures.push(`${where}: no header between --- lines`);
      continue;
    }

    const lines = header[1].split("\n");

    if (!lines.includes(`name: ${name}`)) failures.push(`${where}: header needs "name: ${name}"`);

    if (!lines.some((line) => /^description: \S/.test(line))) {
      failures.push(`${where}: header needs a description`);
    }
  }

  for (const name of existsSync(links) ? readdirSync(links) : []) {
    if (!name.startsWith(".") && !names.includes(name)) {
      failures.push(`.claude/skills/${name}: no skill .agents/skills/${name}/`);
    }
  }

  const ignorePath = join(root, ".prettierignore");
  const ignored = existsSync(ignorePath) ? readFileSync(ignorePath, "utf8").split("\n") : [];
  const locked = existsSync(lockPath) ? JSON.parse(readFileSync(lockPath, "utf8")).skills : {};

  for (const name of Object.keys(locked ?? {})) {
    if (!names.includes(name)) {
      failures.push(`skills-lock.json: lists ${name}, which is not in .agents/skills/`);
    }

    if (!ignored.includes(`.agents/skills/${name}/`)) {
      failures.push(`.prettierignore: needs the line .agents/skills/${name}/, an installed skill`);
    }
  }

  return failures;
}
