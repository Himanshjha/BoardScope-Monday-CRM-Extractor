import { detectBoardType } from "./boardDetector.js";
import { parseContactsBoard } from "./mondayParsers/contactsParser.js";
import { parseDealsBoard } from "./mondayParsers/dealsParser.js";
import { parseLeadsBoard } from "./mondayParsers/leadsParser.js";
import { parseActivitiesBoard } from "./mondayParsers/activitiesParser.js";
import { writeBoardData } from "../storage/storageService.js";
import { showStatus, removeStatus } from "./shadow/statusIndicator.js";

chrome.runtime.onMessage.addListener((message) => {
  if (message.type === "RUN_EXTRACTION") {
    startExtraction();
  }
});

async function startExtraction() {
  const boardType = detectBoardType();

  if (boardType === "unknown") return;

  showStatus({ boardType, status: "loading" });

  try {
    let records = [];

    switch (boardType) {
      case "contacts":
        records = parseContactsBoard();
        break;
      case "deals":
        records = parseDealsBoard();
        break;
      case "leads":
        records = parseLeadsBoard();
        break;
      case "activities":
        records = parseActivitiesBoard();
        break;
    }

    await writeBoardData(boardType, records);

    showStatus({ boardType, status: "success" });
  } catch (error) {
    console.error(error);
    showStatus({ boardType, status: "error" });
  }

  setTimeout(removeStatus, 3000);
}
