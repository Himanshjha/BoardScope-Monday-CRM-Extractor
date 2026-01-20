# BoardScope – Monday CRM Extractor

Chrome Extension to extract CRM data from Monday.com boards (Contacts, Deals, Leads, Activities),
store it locally, and display it in a searchable dashboard.

## Tech Stack
- Chrome Extension (Manifest V3)
- React + TailwindCSS (Popup UI)
- Shadow DOM (visual extraction feedback)
- chrome.storage.local (persistence)

## Features
- Extract data from:
  - Contacts
  - Deals (group-aware: Active / Won / Lost)
  - Leads
  - Activities
- Handles Monday.com Table view
- Deduplication & update-safe storage
- Visual extraction status using Shadow DOM
- Search, filter, delete records
- Last sync timestamp per board
- Real-time sync across tabs
- Export data as CSV / JSON

## Architecture Overview
- Content Script: Board detection & DOM extraction
- Storage Layer: Central schema, deduplication, race-safe writes
- Service Worker: Message routing (MV3 compliant)
- Popup UI: React dashboard reading from storage

## Installation
1. Clone the repository
2. Run `npm install`
3. Build popup UI (`npm run build`)
4. Open `chrome://extensions`
5. Enable Developer Mode
6. Load unpacked → select project root

## DOM Extraction Strategy
- Uses stable `data-testid` selectors
- Group-aware extraction for Deals
- Column-type based parsing (Status, People, Date, Numbers)
- DOM fallback detection for board type

## Notes
- Uses Monday.com free CRM trial
- DOM scraping only (no API integration)
