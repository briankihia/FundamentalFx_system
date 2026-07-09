import React from "react";
import { ArrowUpRight, ArrowDownRight, ArrowRight, X } from "lucide-react";
import { C, mono, sans } from "../constants/forexData";
import { ToneColor, PageHeader, SentimentMeter } from "./Common";

export function WatchlistCard({ item, active, onClick }) {
  const tone = ToneColor(item.tone);
  return (
    <button
      onClick={onClick}
      className="text-left p-4 flex flex-col gap-3"
      style={{
        background: active ? C.bgPanelAlt : C.bgPanel,
        border: `1px solid ${active ? C.borderLight : C.border}`,
        borderLeft: active ? `2px solid ${tone}` : "2px solid transparent",
        cursor: "pointer",
      }}
    >
      <div className="flex items-center justify-between">
        <span style={{ ...sans, color: C.white, fontWeight: 700, fontSize: 14, letterSpacing: "0.02em" }}>
          {item.pair}
        </span>
        <span className="flex items-center gap-1" style={{ ...mono, fontSize: 11, color: item.up ? C.green : C.red }}>
          {item.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {item.change}
        </span>
      </div>
      <span style={{ ...mono, color: C.white, fontSize: 22, fontWeight: 600, lineHeight: 1 }}>{item.price}</span>
      <div className="flex items-center justify-between">
        <span style={{ ...mono, color: C.mutedDim, fontSize: 10 }}>24H SENTIMENT</span>
        <SentimentMeter value={item.sentiment} width={56} />
      </div>
      <span
        className="uppercase px-1.5 py-1 text-center"
        style={{
          ...mono,
          fontSize: 9.5,
          letterSpacing: "0.06em",
          color: tone,
          border: `1px solid ${tone}55`,
          background: `${tone}14`,
        }}
      >
        {item.bias}
      </span>
      <span style={{ ...sans, color: C.mutedDim, fontSize: 10.5, lineHeight: 1.4 }}>{item.driver}</span>
      <span className="flex items-center gap-1" style={{ ...mono, color: C.muted, fontSize: 9.5 }}>
        VIEW IN STREAM <ArrowRight size={10} />
      </span>
    </button>
  );
}

export default function Watchlist({ selected, setSelected, setActiveTab, watchlist = [] }) {
  return (
    <div className="flex flex-col">
      <PageHeader
        index="01"
        title="Macro Watchlist"
        subtitle="Curated currency pairs ranked by a rolling 24-hour sentiment score derived from the news engine. Tap a pair to jump to its filtered headlines in the Sentiment Stream."
        right={
          selected !== "ALL" && (
            <button
              onClick={() => setSelected("ALL")}
              className="flex items-center gap-1"
              style={{ ...mono, fontSize: 10, color: C.muted, letterSpacing: "0.05em", cursor: "pointer" }}
            >
              CLEAR SELECTION <X size={11} />
            </button>
          )
        }
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-px p-4 sm:p-6" style={{ background: C.border }}>
        {watchlist.map((item) => (
          <div key={item.pair} style={{ background: C.bg }}>
            <WatchlistCard
              item={item}
              active={selected === item.base || selected === item.quote}
              onClick={() => {
                setSelected(item.base);
                setActiveTab("stream");
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
