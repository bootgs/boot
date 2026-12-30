import assert from "node:assert/strict";
import { test } from "node:test";
import { boardItemOf } from "./boardItemOf.mjs";

const DATA = {
  repository: {
    issue: {
      id: "I_1",
      projectItems: {
        nodes: [
          { id: "ITEM_other", project: { id: "P_other" } },
          { id: "ITEM_1", project: { id: "P_1" } }
        ]
      }
    }
  },
  organization: {
    projectV2: {
      id: "P_1",
      field: {
        id: "F_1",
        options: [
          { id: "O_todo", name: "Todo" },
          { id: "O_progress", name: "In Progress" }
        ]
      }
    }
  }
};

test("reads the ids of the issue, the board, the card, the field and the option", () => {
  assert.deepEqual(boardItemOf(DATA, "In Progress"), {
    issueId: "I_1",
    projectId: "P_1",
    itemId: "ITEM_1",
    fieldId: "F_1",
    optionId: "O_progress"
  });
});

test("an issue that is not on the board has no card", () => {
  const data = structuredClone(DATA);

  data.repository.issue.projectItems.nodes = [{ id: "ITEM_other", project: { id: "P_other" } }];

  assert.equal(boardItemOf(data, "In Progress").itemId, "");
});

test("a status that the board does not have and an empty answer give empty ids", () => {
  assert.equal(boardItemOf(DATA, "Doing").optionId, "");
  assert.deepEqual(boardItemOf(null, "In Progress"), {
    issueId: "",
    projectId: "",
    itemId: "",
    fieldId: "",
    optionId: ""
  });
  assert.equal(boardItemOf({ organization: { projectV2: null } }, "In Progress").projectId, "");
});
