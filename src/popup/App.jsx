import React, { useEffect, useState } from "react";
import Tabs from "./components/Tabs.jsx";
import SearchBar from "./components/SearchBar.jsx";
import Contacts from "./pages/Contacts.jsx";
import Deals from "./pages/Deals.jsx";
import Leads from "./pages/Leads.jsx";
import Activities from "./pages/Activities.jsx";
import LastSync from "./components/LastSync.jsx";

const TABS = ["contacts", "deals", "leads", "activities"];

export default function App() {
  const [activeTab, setActiveTab] = useState("contacts");
  const [data, setData] = useState({});
  const [query, setQuery] = useState("");

  useEffect(() => {
    console.log("Popup mounted");

    // 🔹 SAFETY CHECK
    if (!chrome?.runtime) {
      console.warn("Chrome runtime not available");
      return;
    }

    // 🔹 PING BACKGROUND (DEBUG)
    chrome.runtime.sendMessage(
      { type: "PING", from: "popup-app" },
      (res) => {
        console.log("Popup got response:", res);
      }
    );

    // 🔹 LOAD STORED DATA
    chrome.storage.local.get("monday_data", (res) => {
      setData(res.monday_data || {});
    });

    // 🔹 LISTEN FOR UPDATES
    const listener = (changes) => {
      if (changes.monday_data) {
        setData(changes.monday_data.newValue);
      }
    };

    chrome.storage.onChanged.addListener(listener);

    return () => {
      chrome.storage.onChanged.removeListener(listener);
    };
  }, []);

  function extractCurrentBoard() {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs?.[0]) return;

      chrome.runtime.sendMessage({
        type: "START_EXTRACTION",
        tabId: tabs[0].id,
      });
    });
  }

  const props = { data, query };

  return (
    <div className="p-3 space-y-3">
      <h1 className="text-lg font-semibold">BoardScope</h1>

      <Tabs tabs={TABS} active={activeTab} onChange={setActiveTab} />

      <SearchBar value={query} onChange={setQuery} />

      <div className="h-[330px] overflow-auto">
        {activeTab === "contacts" && <Contacts {...props} />}
        {activeTab === "deals" && <Deals {...props} />}
        {activeTab === "leads" && <Leads {...props} />}
        {activeTab === "activities" && <Activities {...props} />}
      </div>

      <LastSync lastSync={data?.lastSync?.[activeTab]} />

      <button
        onClick={extractCurrentBoard}
        className="w-full bg-indigo-600 hover:bg-indigo-700 py-2 rounded text-sm text-white"
      >
        Extract Current Board
      </button>
    </div>
  );
}
