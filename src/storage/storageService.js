import { STORAGE_KEY, getEmptySchema } from "./schema.js";

/**
 * Read full storage safely
 */
export async function readStorage() {
  return new Promise(resolve => {
    chrome.storage.local.get([STORAGE_KEY], result => {
      resolve(result[STORAGE_KEY] || getEmptySchema());
    });
  });
}

/**
 * Atomic write using read → merge → write
 */
export async function writeBoardData(boardType, incomingRecords) {
  const data = await readStorage();

  const existing = data[boardType] || [];
  const merged = mergeRecords(existing, incomingRecords);

  data[boardType] = merged;
  data.lastSync[boardType] = Date.now();

  return new Promise(resolve => {
    chrome.storage.local.set({ [STORAGE_KEY]: data }, resolve);
  });
}

/**
 * Merge logic (dedup + update)
 */
function mergeRecords(existing, incoming) {
  const map = new Map();

  existing.forEach(item => {
    map.set(item.id, item);
  });

  incoming.forEach(item => {
    map.set(item.id, {
      ...map.get(item.id),
      ...item
    });
  });

  return Array.from(map.values());
}

/**
 * Delete single record
 */
export async function deleteRecord(boardType, recordId) {
  const data = await readStorage();

  data[boardType] = data[boardType].filter(r => r.id !== recordId);

  return new Promise(resolve => {
    chrome.storage.local.set({ [STORAGE_KEY]: data }, resolve);
  });
}

/**
 * Clear board data (optional utility)
 */
export async function clearBoard(boardType) {
  const data = await readStorage();
  data[boardType] = [];
  data.lastSync[boardType] = null;

  return new Promise(resolve => {
    chrome.storage.local.set({ [STORAGE_KEY]: data }, resolve);
  });
}
