import React, { useMemo } from "react";
import { Clock, TrendingUp, TrendingDown, Minus, Search } from "lucide-react";
import { C, mono, sans } from "../constants/forexData";
import { PageHeader, ImpactBadge, CurrencyBadge, SentimentMeter, CurrencyFilterChips } from "./Common";

export function NewsItem({ item }) {
  const sentColor = item.sentiment > 0.15 ? C.green : item.sentiment < -0.15 ? C.red : C.gold;
  return (
    <div className="px-4 sm:px-6 py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <Clock size={11} style={{ color: C.mutedDim }} />
          <span style={{ ...mono, color: C.mutedDim, fontSize: 10.5 }}>
            {item.time} {item.tz}
          </span>
          <span style={{ ...mono, color: C.borderLight, fontSize: 10.5 }}>·</span>
          <span style={{ ...mono, color: C.muted, fontSize: 10.5, letterSpacing: "0.03em" }}>{item.source}</span>
        </div>
        {item.sentiment > 0 ? (
          <TrendingUp size={12} style={{ color: sentColor }} />
        ) : item.sentiment < 0 ? (
          <TrendingDown size={12} style={{ color: sentColor }} />
        ) : (
          <Minus size={12} style={{ color: sentColor }} />
        )}
      </div>

      <p style={{ ...sans, color: C.white, fontSize: 13, fontWeight: 600, lineHeight: 1.4, marginBottom: 4 }}>
        {item.headline}
      </p>
      <p style={{ ...sans, color: C.muted, fontSize: 11.5, lineHeight: 1.45, marginBottom: 8 }}>{item.summary}</p>

      <div className="flex items-center flex-wrap gap-2">
        <div className="flex items-center gap-1">
          <span style={{ ...mono, color: C.mutedDim, fontSize: 9 }}>IMPACT</span>
          <ImpactBadge impact={item.impact} />
        </div>
        <div className="flex items-center gap-1">
          <span style={{ ...mono, color: C.mutedDim, fontSize: 9 }}>TARGET</span>
          <CurrencyBadge code={item.target} />
        </div>
        <div className="flex items-center gap-1 ml-auto">
          <span style={{ ...mono, color: C.mutedDim, fontSize: 9 }}>SENTIMENT</span>
          <SentimentMeter value={item.sentiment} width={48} />
        </div>
      </div>
    </div>
  );
}

export default function LiveSentimentStream({ filter, setFilter, news = [] }) {
  const filtered = useMemo(() => (filter === "ALL" ? news : news.filter((n) => n.target === filter)), [filter, news]);

  return (
    <div className="flex flex-col">
      <PageHeader
        index="03"
        title="Live Sentiment Stream"
        subtitle="Raw news items as they're parsed and scored by the backend AI worker. Filter by currency to see only the headlines moving a specific pair."
        right={
          <div className="flex items-center gap-1.5">
            <span className="heartbeat-dot" style={{ background: C.green, width: 6, height: 6 }} />
            <span style={{ ...mono, color: C.mutedDim, fontSize: 10 }}>
              {filtered.length} ITEM{filtered.length === 1 ? "" : "S"}
            </span>
          </div>
        }
      />
      <div className="px-4 sm:px-6 py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
        <CurrencyFilterChips value={filter} onChange={setFilter} />
      </div>
      <div>
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 py-16">
            <Search size={18} style={{ color: C.mutedDim }} />
            <span style={{ ...mono, color: C.mutedDim, fontSize: 11 }}>NO ARTICLES MATCH THIS FILTER</span>
          </div>
        ) : (
          filtered.map((item) => <NewsItem key={item.id} item={item} />)
        )}
      </div>
    </div>
  );
}
