console.log("✅ BoardScope background script loaded");

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {

  if (msg.type === "START_EXTRACTION") {
    chrome.tabs.sendMessage(msg.tabId, { type: "EXTRACT_BOARD" });
  }

  if (msg.type === "EXTRACTION_RESULT") {
    const data = {
      contacts: msg.payload.records,
      deals: msg.payload.records,
      leads: msg.payload.records,
      activities: msg.payload.records,
      lastSync: {
        contacts: msg.payload.extractedAt,
        deals: msg.payload.extractedAt,
        leads: msg.payload.extractedAt,
        activities: msg.payload.extractedAt
      }
    };

    chrome.storage.local.set({ monday_data: data });
    console.log("💾 Data saved to storage");
  }
});
