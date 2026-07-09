import React from "react";
import { ArrowUpRight, ArrowDownRight, ArrowRight, AlertTriangle } from "lucide-react";
import { C, mono, sans } from "../constants/forexData";
import { ToneColor, PageHeader, SentimentMeter, CurrencyBadge } from "./Common";

export function OverviewCard({ item, onOpen }) {
  const tone = ToneColor(item.tone);
  return (
    <button
      onClick={onOpen}
      className="text-left p-3.5 flex flex-col gap-2"
      style={{ background: C.bgPanel, border: `1px solid ${C.border}`, borderLeft: `2px solid ${tone}`, cursor: "pointer" }}
    >
      <div className="flex items-center justify-between">
        <span style={{ ...sans, color: C.white, fontWeight: 700, fontSize: 13 }}>{item.pair}</span>
        <span className="flex items-center gap-1" style={{ ...mono, fontSize: 10.5, color: item.up ? C.green : C.red }}>
          {item.up ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
          {item.change}
        </span>
      </div>
      <span style={{ ...mono, color: C.white, fontSize: 18, fontWeight: 600 }}>{item.price}</span>
      <SentimentMeter value={item.sentiment} width={64} />
    </button>
  );
}

export default function Overview({ 
  setActiveTab, 
  setFilter, 
  watchlist = [], 
  calendar = [], 
  news = [], 
  cbBiases = [],
  bondYields = []
}) {
  const nextHighImpact = calendar.find((c) => c.impact === "high" || c.impact === "High");
  const latestNews = news.slice(0, 4);

  return (
    <div className="flex flex-col">
      <PageHeader
        index="00"
        title="Overview"
        subtitle="A quick read on the whole system: current pricing and sentiment per pair, the next major data release, and the most recent headlines feeding the engine."
      />

      <div className="p-4 sm:p-6 flex flex-col gap-6">
        <div>
          <span style={{ ...mono, color: C.mutedDim, fontSize: 10.5, letterSpacing: "0.06em" }}>
            PAIRS — TAP TO OPEN IN WATCHLIST
          </span>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mt-2">
            {watchlist.map((item) => (
              <OverviewCard
                key={item.pair}
                item={item}
                onOpen={() => {
                  setFilter(item.base);
                  setActiveTab("watchlist");
                }}
              />
            ))}
          </div>
        </div>

        {nextHighImpact && (
          <div>
            <span style={{ ...mono, color: C.mutedDim, fontSize: 10.5, letterSpacing: "0.06em" }}>
              NEXT HIGH-IMPACT RELEASE
            </span>
            <button
              onClick={() => setActiveTab("calendar")}
              className="w-full text-left mt-2 p-4 flex items-center justify-between gap-4 flex-wrap"
              style={{ background: `${C.gold}0A`, border: `1px solid ${C.gold}`, cursor: "pointer" }}
            >
              <div className="flex items-center gap-3">
                <AlertTriangle size={16} style={{ color: C.gold, flexShrink: 0 }} />
                <div className="flex flex-col gap-0.5">
                  <span style={{ ...sans, color: C.white, fontWeight: 700, fontSize: 13 }}>
                    {nextHighImpact.event}
                  </span>
                  <span style={{ ...sans, color: C.muted, fontSize: 11.5 }}>{nextHighImpact.prediction}</span>
                </div>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <CurrencyBadge code={nextHighImpact.currency} />
                <span style={{ ...mono, color: C.white, fontSize: 13 }}>
                  {nextHighImpact.time} {nextHighImpact.tz}
                </span>
              </div>
            </button>
          </div>
        )}

        <div>
          <div className="flex items-center justify-between">
            <span style={{ ...mono, color: C.mutedDim, fontSize: 10.5, letterSpacing: "0.06em" }}>
              LATEST SENTIMENT
            </span>
            <button
              onClick={() => setActiveTab("stream")}
              className="flex items-center gap-1"
              style={{ ...mono, color: C.muted, fontSize: 10.5, cursor: "pointer" }}
            >
              VIEW FULL STREAM <ArrowRight size={11} />
            </button>
          </div>
          <div className="mt-2" style={{ border: `1px solid ${C.border}` }}>
            {latestNews.length === 0 ? (
              <div className="p-4 text-center" style={{ ...mono, color: C.mutedDim, fontSize: 11.5 }}>
                NO LATEST ARTICLES RECORDED
              </div>
            ) : (
              latestNews.map((n, i) => {
                const sentColor = n.sentiment > 0.15 ? C.green : n.sentiment < -0.15 ? C.red : C.gold;
                return (
                  <div
                    key={n.id}
                    className="flex items-center justify-between gap-3 px-4 py-2.5"
                    style={{ borderBottom: i < latestNews.length - 1 ? `1px solid ${C.border}` : "none" }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span style={{ ...mono, color: C.mutedDim, fontSize: 10.5, flexShrink: 0 }}>{n.time}</span>
                      <span style={{ ...sans, color: C.white, fontSize: 12, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {n.headline}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <CurrencyBadge code={n.target} />
                      <span style={{ ...mono, fontSize: 11, color: sentColor }}>
                        {n.sentiment > 0 ? "+" : ""}
                        {n.sentiment.toFixed(2)}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div>
          <span style={{ ...mono, color: C.mutedDim, fontSize: 10.5, letterSpacing: "0.06em" }}>
            CENTRAL BANK BIAS & POLICY RATES
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mt-2">
            {cbBiases.map((cb) => (
              <div key={cb.name} className="p-3 flex flex-col gap-1" style={{ border: `1px solid ${C.border}` }}>
                <div className="flex justify-between items-center">
                  <span style={{ ...mono, color: C.mutedDim, fontSize: 10 }}>{cb.name}</span>
                  <span style={{ ...mono, color: C.mutedDim, fontSize: 9.5, fontWeight: 500 }}>{cb.rate}</span>
                </div>
                <span style={{ ...mono, color: ToneColor(cb.tone), fontSize: 12, fontWeight: 700 }}>{cb.bias}</span>
              </div>
            ))}
          </div>
        </div>

        {bondYields && bondYields.length > 0 && (
          <div>
            <span style={{ ...mono, color: C.mutedDim, fontSize: 10.5, letterSpacing: "0.06em" }}>
              10-YEAR GOVERNMENT BOND YIELDS
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mt-2">
              {bondYields.map((by) => (
                <div key={by.country} className="p-3 flex flex-col gap-1" style={{ border: `1px solid ${C.border}` }}>
                  <span style={{ ...mono, color: C.mutedDim, fontSize: 10 }}>{by.name} ({by.symbol})</span>
                  <span style={{ ...mono, color: C.white, fontSize: 13, fontWeight: 700 }}>{by.yield_value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
