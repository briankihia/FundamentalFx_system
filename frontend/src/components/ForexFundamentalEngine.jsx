import React, { useState, useEffect } from "react";
import { C, sans, WATCHLIST, CALENDAR, NEWS, CENTRAL_BANKS } from "../constants/forexData";
import GlobalHeader from "./GlobalHeader";
import Sidebar from "./Sidebar";
import MobileTabBar from "./MobileTabBar";
import Overview from "./Overview";
import Watchlist from "./Watchlist";
import EconomicCalendar from "./EconomicCalendar";
import LiveSentimentStream from "./LiveSentimentStream";
import CentralBankChat from "./CentralBankChat";
import Guide from "./Guide";


export default function ForexFundamentalEngine() {
  const [activeTab, setActiveTab] = useState("overview");
  const [filter, setFilter] = useState("ALL");

  // Dynamic state with mock fallbacks
  const [watchlist, setWatchlist] = useState(WATCHLIST);
  const [calendar, setCalendar] = useState(CALENDAR);
  const [news, setNews] = useState(NEWS);
  const [cbBiases, setCbBiases] = useState(CENTRAL_BANKS);
  const [bondYields, setBondYields] = useState([]);
  const [isSyncing, setIsSyncing] = useState(false);

  const fetchAllData = async () => {
    try {
      const [watchlistRes, calendarRes, newsRes, cbRes, yieldsRes] = await Promise.all([
        fetch("http://localhost:8000/api/watchlist"),
        fetch("http://localhost:8000/api/calendar"),
        fetch("http://localhost:8000/api/news"),
        fetch("http://localhost:8000/api/central-banks"),
        fetch("http://localhost:8000/api/bond-yields"),
      ]);

      if (watchlistRes.ok) {
        const data = await watchlistRes.json();
        if (data.length > 0) setWatchlist(data);
      }
      if (calendarRes.ok) {
        const data = await calendarRes.json();
        if (data.length > 0) setCalendar(data);
      }
      if (newsRes.ok) {
        const data = await newsRes.json();
        if (data.length > 0) setNews(data);
      }
      if (cbRes.ok) {
        const data = await cbRes.json();
        if (data.length > 0) setCbBiases(data);
      }
      if (yieldsRes.ok) {
        const data = await yieldsRes.json();
        if (data.length > 0) setBondYields(data);
      }
    } catch (error) {
      console.warn("Backend down, using offline mock data:", error);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const triggerIngestion = async () => {
    setIsSyncing(true);
    try {
      await fetch("http://localhost:8000/api/ingest", { method: "POST" });
      setTimeout(async () => {
        await fetchAllData();
        setIsSyncing(false);
      }, 1500);
    } catch (error) {
      console.error("Error triggering ingestion:", error);
      setIsSyncing(false);
    }
  };

  const isAgent = activeTab === "agent";

  return (
    <div className="w-full" style={{ background: C.bg, ...sans, height: "100vh", display: "flex", flexDirection: "column" }}>
      <style>{`
        @keyframes heartbeat-pulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(16,185,129,0.5); }
          50% { opacity: 0.55; box-shadow: 0 0 0 4px rgba(16,185,129,0); }
        }
        .heartbeat-dot {
          width: 7px; height: 7px; border-radius: 50%; display: inline-block;
          animation: heartbeat-pulse 1.6s ease-in-out infinite; flex-shrink: 0;
        }
        .calendar-row:hover { background: ${C.bgPanelAlt} !important; }
        .custom-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
        .custom-scroll::-webkit-scrollbar-track { background: ${C.bgPanel}; }
        .custom-scroll::-webkit-scrollbar-thumb { background: ${C.borderLight}; }
        .custom-scroll::-webkit-scrollbar-thumb:hover { background: ${C.muted}; }
        .no-scrollbar-x::-webkit-scrollbar { height: 0; }
        .typing-dots::after { content: ''; animation: typing-dots-anim 1.2s steps(4, end) infinite; }
        @keyframes typing-dots-anim {
          0% { content: ''; } 25% { content: '.'; } 50% { content: '..'; } 75% { content: '...'; } 100% { content: ''; }
        }
        input::placeholder { color: ${C.mutedDim}; }
        table { border-spacing: 0; }
      `}</style>

      <GlobalHeader cbBiases={cbBiases} triggerIngestion={triggerIngestion} isSyncing={isSyncing} />

      <div className="flex flex-1 min-h-0">
        <Sidebar active={activeTab} setActive={setActiveTab} calendar={calendar} news={news} />

        <div className="flex flex-col flex-1 min-h-0">
          <MobileTabBar active={activeTab} setActive={setActiveTab} calendar={calendar} news={news} />

          <div className={isAgent ? "flex-1 min-h-0 flex flex-col" : "flex-1 min-h-0 overflow-y-auto custom-scroll"}>
            {activeTab === "overview" && (
              <Overview 
                setActiveTab={setActiveTab} 
                setFilter={setFilter} 
                watchlist={watchlist} 
                calendar={calendar} 
                news={news}
                cbBiases={cbBiases}
                bondYields={bondYields}
              />
            )}
            {activeTab === "watchlist" && (
              <Watchlist 
                selected={filter} 
                setSelected={setFilter} 
                setActiveTab={setActiveTab} 
                watchlist={watchlist}
              />
            )}
            {activeTab === "calendar" && (
              <EconomicCalendar calendar={calendar} />
            )}
            {activeTab === "stream" && (
              <LiveSentimentStream filter={filter} setFilter={setFilter} news={news} />
            )}
            {activeTab === "agent" && (
              <CentralBankChat />
            )}
            {activeTab === "guide" && (
              <Guide />
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
