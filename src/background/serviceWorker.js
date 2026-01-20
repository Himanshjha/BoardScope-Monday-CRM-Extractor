// Service Worker for BoardScope (Manifest V3)

chrome.runtime.onInstalled.addListener(() => {
  console.log("BoardScope installed");
});

/**
 * Message Router
 * Handles messages from popup & content scripts
 */
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "PING") {
    sendResponse({ status: "alive" });
    return true;
  }

  if (message.type === "START_EXTRACTION") {
    handleExtraction(sender.tab.id);
    sendResponse({ status: "started" });
    return true;
  }
});

/**
 * Inject extraction trigger into active tab
 */
async function handleExtraction(tabId) {
  try {
    await chrome.tabs.sendMessage(tabId, {
      type: "RUN_EXTRACTION"
    });
  } catch (error) {
    console.error("Failed to send extraction message:", error);
  }
}
