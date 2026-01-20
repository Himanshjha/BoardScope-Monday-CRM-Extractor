console.log("✅ BoardScope content script loaded");

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "EXTRACT_BOARD") {
    console.log("📤 Extracting Monday board…");

    const rows = document.querySelectorAll('[data-testid="pulse-row"]');

    const records = [];

    rows.forEach(row => {
      const cells = row.querySelectorAll('[data-testid="cell"]');

      const record = {};
      cells.forEach(cell => {
        const label = cell.getAttribute("aria-label");
        const text = cell.innerText?.trim();
        if (label && text) {
          record[label] = text;
        }
      });

      if (Object.keys(record).length) records.push(record);
    });

    chrome.runtime.sendMessage({
      type: "EXTRACTION_RESULT",
      payload: {
        records,
        extractedAt: Date.now()
      }
    });
  }
});
