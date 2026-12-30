import { agentRuleFailures } from "../rules/agentRuleFailures.mjs";
import { protocolFailures } from "../rules/protocolFailures.mjs";
import { scriptFileFailures } from "../rules/scriptFileFailures.mjs";
import { scriptFolderFailures } from "../rules/scriptFolderFailures.mjs";
import { scriptImportFailures } from "../rules/scriptImportFailures.mjs";
import { scriptIndexFailures } from "../rules/scriptIndexFailures.mjs";
import { scriptTestFailures } from "../rules/scriptTestFailures.mjs";
import { skillFailures } from "../rules/skillFailures.mjs";
import { testNameFailures } from "../rules/testNameFailures.mjs";

/**
 * The rules, in the order they run. `id` is the name for `--rule`, `check` takes the absolute path
 * of the repository root and returns the failures, `summary` says what holds when it passes.
 */
export const RULES = [
  {
    id: "test-names",
    check: testNameFailures,
    summary: "a test under test/unit/ or test/integration/ carries the suffix of its folder"
  },
  {
    id: "script-folders",
    check: scriptFolderFailures,
    summary: "a script is a folder with a README.md and a main.mjs entry file"
  },
  {
    id: "script-files",
    check: scriptFileFailures,
    summary: "a script file declares one function at most"
  },
  {
    id: "script-imports",
    check: scriptImportFailures,
    summary: "a script imports nothing from outside its folder"
  },
  {
    id: "script-index",
    check: scriptIndexFailures,
    summary: "scripts/README.md links every script"
  },
  {
    id: "script-tests",
    check: scriptTestFailures,
    summary: "a function of a script has tests next to it"
  },
  {
    id: "protocols",
    check: protocolFailures,
    summary: "a protocol has a valid header, a checklist and a row in the index"
  },
  {
    id: "skills",
    check: skillFailures,
    summary: "a skill is a folder in .agents/skills/ with a SKILL.md and a link in .claude/skills/"
  },
  {
    id: "agent-rules",
    check: agentRuleFailures,
    summary: "the list of rules in AGENTS.md that no tool checks has seven items at most"
  }
];
