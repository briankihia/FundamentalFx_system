import React, { useState } from "react";
import { C, sans } from "../constants/forexData";
import GlobalHeader from "./GlobalHeader";
import Sidebar from "./Sidebar";
import MobileTabBar from "./MobileTabBar";
import Overview from "./Overview";
import Watchlist from "./Watchlist";
import EconomicCalendar from "./EconomicCalendar";
import LiveSentimentStream from "./LiveSentimentStream";
import CentralBankChat from "./CentralBankChat";

export default function ForexFundamentalEngine() {
  const [activeTab, setActiveTab] = useState("overview");
  const [filter, setFilter] = useState("ALL");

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

      <GlobalHeader />

      <div className="flex flex-1 min-h-0">
        <Sidebar active={activeTab} setActive={setActiveTab} />

        <div className="flex flex-col flex-1 min-h-0">
          <MobileTabBar active={activeTab} setActive={setActiveTab} />

          <div className={isAgent ? "flex-1 min-h-0 flex flex-col" : "flex-1 min-h-0 overflow-y-auto custom-scroll"}>
            {activeTab === "overview" && <Overview setActiveTab={setActiveTab} setFilter={setFilter} />}
            {activeTab === "watchlist" && (
              <Watchlist selected={filter} setSelected={setFilter} setActiveTab={setActiveTab} />
            )}
            {activeTab === "calendar" && <EconomicCalendar />}
            {activeTab === "stream" && <LiveSentimentStream filter={filter} setFilter={setFilter} />}
            {activeTab === "agent" && <CentralBankChat />}
          </div>
        </div>
      </div>
    </div>
  );
}
