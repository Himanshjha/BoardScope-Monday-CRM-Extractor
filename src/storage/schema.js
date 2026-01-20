/**
 * Central storage schema for BoardScope
 */

export const STORAGE_KEY = "monday_data";

export function getEmptySchema() {
  return {
    contacts: [],
    deals: [],
    leads: [],
    activities: [],
    lastSync: {
      contacts: null,
      deals: null,
      leads: null,
      activities: null
    }
  };
}
