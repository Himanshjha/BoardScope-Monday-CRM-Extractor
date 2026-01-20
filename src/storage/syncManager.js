import { STORAGE_KEY } from "./schema.js";

/**
 * Listen for storage changes across tabs / contexts
 */
export function subscribeToStorageChanges(callback) {
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes[STORAGE_KEY]) {
      callback(changes[STORAGE_KEY].newValue);
    }
  });
}
