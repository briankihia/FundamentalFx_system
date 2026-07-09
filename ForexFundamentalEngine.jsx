import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  CalendarDays,
  Circle,
  Clock,
  LayoutGrid,
  Minus,
  Radio,
  Search,
  Send,
  Sparkles,
  TrendingDown,
  TrendingUp,
  X,
} from "lucide-react";

/* ============================================================================
   DESIGN TOKENS
   Colors are applied via inline style rather than Tailwind arbitrary-value
   classes, since this component may render in environments without a
   Tailwind JIT compiler. Layout, spacing and responsive breakpoints remain
   core Tailwind utilities (flex, grid, hidden, lg:flex, etc.)
============================================================================ */
const C = {
  bg: "#0B0C0E",
  bgPanel: "#121316",
  bgPanelAlt: "#16181B",
  border: "#262930",
  borderLight: "#33363D",
  white: "#FFFFFF",
  muted: "#94A3B8",
  mutedDim: "#5B6472",
  green: "#10B981",
  greenDim: "#0B3B2C",
  red: "#EF4444",
  redDim: "#3A1517",
  gold: "#F59E0B",
  goldDim: "#3D2B0A",
};

const mono = { fontFamily: "'JetBrains Mono','SFMono-Regular',Menlo,Consolas,monospace" };
const sans = { fontFamily: "'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" };

/* ============================================================================
   DUMMY DATA
============================================================================ */

const WATCHLIST = [
  {
    pair: "EUR/USD",
    base: "EUR",
    quote: "USD",
    price: "1.08420",
    change: "+0.12%",
    up: true,
    sentiment: 0.42,
    bias: "BULLISH ACCELERATION",
    tone: "green",
    volume: "$142.3B",
    driver: "ECB disinflation narrative intact, USD demand softening pre-NFP",
  },
  {
    pair: "GBP/USD",
    base: "GBP",
    quote: "USD",
    price: "1.26940",
    change: "-0.08%",
    up: false,
    sentiment: -0.15,
    bias: "NEUTRAL DRIFT",
    tone: "gray",
    volume: "$61.7B",
    driver: "BOE cut priced at 78%, rhetoric split on dissent count",
  },
  {
    pair: "USD/JPY",
    base: "USD",
    quote: "JPY",
    price: "161.483",
    change: "+0.34%",
    up: true,
    sentiment: 0.68,
    bias: "BULLISH ACCELERATION",
    tone: "green",
    volume: "$98.4B",
    driver: "Yield differential widening, MoF verbal intervention ignored",
  },
  {
    pair: "AUD/USD",
    base: "AUD",
    quote: "USD",
    price: "0.65210",
    change: "-0.41%",
    up: false,
    sentiment: -0.55,
    bias: "BEARISH DRAG",
    tone: "red",
    volume: "$34.2B",
    driver: "Iron ore weakness compounding RBA pause expectations",
  },
];

const CALENDAR = [
  {
    time: "08:30",
    tz: "EST",
    currency: "USD",
    event: "Non-Farm Payrolls",
    forecast: "185K",
    previous: "206K",
    impact: "high",
    prediction: "Undershoot likely to pressure USD; prior-month revision is the real swing factor.",
  },
  {
    time: "08:30",
    tz: "EST",
    currency: "USD",
    event: "Unemployment Rate",
    forecast: "4.0%",
    previous: "4.0%",
    impact: "high",
    prediction: "Stable print expected; limited independent reaction absent a payrolls surprise.",
  },
  {
    time: "10:00",
    tz: "EST",
    currency: "EUR",
    event: "CPI MoM (Flash)",
    forecast: "0.3%",
    previous: "0.2%",
    impact: "medium",
    prediction: "In-line reading keeps ECB on its current hold trajectory into Q3.",
  },
  {
    time: "19:50",
    tz: "EST",
    currency: "JPY",
    event: "BOJ Summary of Opinions",
    forecast: "—",
    previous: "—",
    impact: "high",
    prediction: "Rhetoric parsing points to continuity of dovish forward guidance, yen-negative.",
  },
  {
    time: "02:00",
    tz: "EST",
    currency: "GBP",
    event: "BOE Rate Decision",
    forecast: "5.00%",
    previous: "5.25%",
    impact: "high",
    prediction: "25bp cut priced at 78%; hawkish dissent count is the key swing variable.",
  },
  {
    time: "21:30",
    tz: "EST",
    currency: "AUD",
    event: "Employment Change",
    forecast: "22.0K",
    previous: "-6.6K",
    impact: "medium",
    prediction: "Rebound likely; reinforces RBA hold bias if consensus is met or beaten.",
  },
  {
    time: "05:00",
    tz: "EST",
    currency: "EUR",
    event: "ECB Lagarde Speech",
    forecast: "—",
    previous: "—",
    impact: "low",
    prediction: "Scheduled remarks at a banking conference; low probability of new guidance.",
  },
];

const NEWS = [
  {
    id: 1,
    time: "14:32:07",
    tz: "UTC",
    source: "Reuters",
    headline: "Fed's Waller signals patience on rate cuts amid sticky services inflation",
    summary: "Hawkish repricing risk as core services CPI proves stickier than the Fed's 2% path assumes.",
    impact: "High",
    target: "USD",
    sentiment: 0.61,
  },
  {
    id: 2,
    time: "14:11:52",
    tz: "UTC",
    source: "Bloomberg",
    headline: "ECB's Lagarde: incoming data broadly consistent with the disinflation path",
    summary: "Language reiterates prior guidance; desk reads this as a non-event for near-term EUR positioning.",
    impact: "Medium",
    target: "EUR",
    sentiment: 0.05,
  },
  {
    id: 3,
    time: "13:47:19",
    tz: "UTC",
    source: "Bloomberg RSS",
    headline: "BOE's Bailey hints at a gradual and careful approach to further cuts",
    summary: "Softer easing path than money markets had priced, trimming near-term GBP downside.",
    impact: "High",
    target: "GBP",
    sentiment: -0.22,
  },
  {
    id: 4,
    time: "13:22:44",
    tz: "UTC",
    source: "Nikkei Wire",
    headline: "Japan officials issue fresh verbal warning as yen weakness accelerates past 161",
    summary: "Third verbal intervention this week; market continues to fade the rhetoric absent spot action.",
    impact: "High",
    target: "JPY",
    sentiment: -0.48,
  },
  {
    id: 5,
    time: "12:58:03",
    tz: "UTC",
    source: "AFR",
    headline: "RBA minutes show board debated further hikes before opting to hold",
    summary: "Hawkish-hold framing keeps AUD carry appeal intact despite broader risk-off tone.",
    impact: "Medium",
    target: "AUD",
    sentiment: 0.18,
  },
  {
    id: 6,
    time: "12:30:11",
    tz: "UTC",
    source: "Reuters",
    headline: "US Treasury yields climb across the curve as payrolls print looms",
    summary: "10-year yield extends gains, underpinning short-term USD strength into the release.",
    impact: "Low",
    target: "USD",
    sentiment: 0.31,
  },
  {
    id: 7,
    time: "12:04:38",
    tz: "UTC",
    source: "Bloomberg",
    headline: "Eurozone composite PMI slips below the 50 contraction threshold",
    summary: "Broad-based softness across manufacturing and services adds to the ECB's dovish case.",
    impact: "High",
    target: "EUR",
    sentiment: -0.39,
  },
  {
    id: 8,
    time: "11:41:57",
    tz: "UTC",
    source: "Reuters",
    headline: "Australian retail sales beat expectations on discretionary spending rebound",
    summary: "Consumption resilience further narrows the case for an imminent RBA cut cycle.",
    impact: "Medium",
    target: "AUD",
    sentiment: 0.27,
  },
  {
    id: 9,
    time: "11:15:29",
    tz: "UTC",
    source: "Financial Times",
    headline: "UK gilt yields fall after softer-than-expected wage growth data",
    summary: "Labor market cooling gives the BOE more room to proceed with a gradual cut path.",
    impact: "Medium",
    target: "GBP",
    sentiment: -0.19,
  },
  {
    id: 10,
    time: "10:52:06",
    tz: "UTC",
    source: "Bloomberg RSS",
    headline: "BOJ's Ueda declines to commit to a timeline for further policy normalization",
    summary: "Vague sequencing language read as dovish-leaning, keeping carry trades supported.",
    impact: "High",
    target: "JPY",
    sentiment: -0.33,
  },
];

const CENTRAL_BANKS = [
  { name: "FED", bias: "HAWKISH", tone: "gold" },
  { name: "ECB", bias: "NEUTRAL", tone: "gray" },
  { name: "BOJ", bias: "DOVISH", tone: "red" },
  { name: "BOE", bias: "HAWKISH-LEAN", tone: "gold" },
  { name: "RBA", bias: "NEUTRAL", tone: "gray" },
];

const CHAT_SEED = [
  {
    role: "user",
    text: "What has been the general sentiment on the Bank of England over the last two weeks?",
  },
  { role: "agent", text: "__BOE_SUMMARY__" },
];

const BOE_SUMMARY = [
  "Net sentiment has drifted from -0.31 to -0.19 over the trailing 14 days — still cut-leaning, but the slope is flattening.",
  "Bailey's most recent remarks (\"gradual and careful\") were tagged as a hawkish surprise relative to the prior week's tone.",
  "Wage growth softness on Jul 3 was the single largest dovish contribution to the rolling score.",
  "Dissent-count speculation ahead of the next MPC vote is now the dominant driver of headline volatility.",
  "83 articles processed, 61% sourced from Reuters / Bloomberg RSS, 12% from BOE primary transcripts.",
];

const CURRENCIES = ["ALL", "USD", "EUR", "GBP", "JPY", "AUD"];

const NAV_ITEMS = [
  { id: "overview", index: "00", label: "Overview", icon: LayoutGrid },
  { id: "watchlist", index: "01", label: "Watchlist", icon: TrendingUp },
  { id: "calendar", index: "02", label: "Calendar", icon: CalendarDays },
  { id: "stream", index: "03", label: "Sentiment Stream", icon: Radio },
  { id: "agent", index: "04", label: "Agent", icon: Sparkles },
];

/* ============================================================================
   SMALL PRIMITIVES
============================================================================ */

function ToneColor(tone) {
  if (tone === "green") return C.green;
  if (tone === "red") return C.red;
  if (tone === "gold") return C.gold;
  return C.muted;
}

function PageHeader({ index, title, subtitle, right }) {
  return (
    <div
      className="flex flex-col gap-1 px-4 sm:px-6 py-4"
      style={{ borderBottom: `1px solid ${C.border}`, background: C.bgPanelAlt }}
    >
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2.5">
          <span style={{ ...mono, color: C.mutedDim, fontSize: 11, letterSpacing: "0.05em" }}>{index}</span>
          <span
            className="uppercase"
            style={{ ...sans, color: C.white, fontSize: 14, fontWeight: 700, letterSpacing: "0.08em" }}
          >
            {title}
          </span>
        </div>
        {right}
      </div>
      {subtitle && (
        <span style={{ ...sans, color: C.muted, fontSize: 12, lineHeight: 1.4, maxWidth: 620 }}>{subtitle}</span>
      )}
    </div>
  );
}

function SentimentMeter({ value, width = 72 }) {
  const pct = ((value + 1) / 2) * 100;
  const color = value > 0.15 ? C.green : value < -0.15 ? C.red : C.gold;
  return (
    <div className="flex items-center gap-2">
      <div style={{ width, height: 4, background: C.border, position: "relative" }}>
        <div style={{ position: "absolute", left: "50%", top: -3, bottom: -3, width: 1, background: C.borderLight }} />
        <div
          style={{
            position: "absolute",
            top: -2,
            height: 8,
            width: 2,
            left: `calc(${pct}% - 1px)`,
            background: color,
          }}
        />
      </div>
      <span style={{ ...mono, fontSize: 11, color, minWidth: 34 }}>
        {value > 0 ? "+" : ""}
        {value.toFixed(2)}
      </span>
    </div>
  );
}

function ImpactBadge({ impact }) {
  const level = impact.toLowerCase();
  const color = level === "high" ? C.gold : level === "medium" ? C.muted : C.mutedDim;
  const bg = level === "high" ? C.goldDim : "transparent";
  return (
    <span
      className="uppercase px-1.5 py-0.5"
      style={{
        ...mono,
        fontSize: 9.5,
        letterSpacing: "0.08em",
        color,
        background: bg,
        border: `1px solid ${level === "high" ? C.gold : C.border}`,
      }}
    >
      {impact}
    </span>
  );
}

function CurrencyBadge({ code }) {
  return (
    <span
      className="px-1.5 py-0.5"
      style={{
        ...mono,
        fontSize: 10,
        letterSpacing: "0.05em",
        color: C.white,
        border: `1px solid ${C.borderLight}`,
        background: C.bgPanelAlt,
      }}
    >
      {code}
    </span>
  );
}

function CurrencyFilterChips({ value, onChange }) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar-x">
      {CURRENCIES.map((c) => {
        const active = value === c;
        return (
          <button
            key={c}
            onClick={() => onChange(c)}
            className="px-2.5 py-1 flex-shrink-0"
            style={{
              ...mono,
              fontSize: 10.5,
              letterSpacing: "0.05em",
              color: active ? C.bg : C.muted,
              background: active ? C.white : "transparent",
              border: `1px solid ${active ? C.white : C.border}`,
              cursor: "pointer",
            }}
          >
            {c}
          </button>
        );
      })}
    </div>
  );
}

/* ============================================================================
   NAVIGATION — sidebar (desktop) + horizontal tab bar (mobile)
============================================================================ */

function badgeFor(id) {
  if (id === "calendar") return CALENDAR.filter((c) => c.impact === "high").length;
  if (id === "stream") return NEWS.length;
  return null;
}

function Sidebar({ active, setActive }) {
  return (
    <aside
      className="hidden lg:flex flex-col flex-shrink-0"
      style={{ width: 216, borderRight: `1px solid ${C.border}`, background: C.bg }}
    >
      <nav className="flex flex-col py-2">
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          const Icon = item.icon;
          const badge = badgeFor(item.id);
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className="flex items-center gap-3 px-4 py-3 text-left"
              style={{
                background: isActive ? C.bgPanelAlt : "transparent",
                borderLeft: `2px solid ${isActive ? C.white : "transparent"}`,
                cursor: "pointer",
              }}
            >
              <Icon size={15} style={{ color: isActive ? C.white : C.mutedDim, flexShrink: 0 }} />
              <span className="flex-1" style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ ...mono, color: C.mutedDim, fontSize: 9, letterSpacing: "0.06em" }}>
                  {item.index}
                </span>
                <span
                  style={{
                    ...sans,
                    color: isActive ? C.white : C.muted,
                    fontSize: 12.5,
                    fontWeight: isActive ? 600 : 500,
                  }}
                >
                  {item.label}
                </span>
              </span>
              {badge !== null && (
                <span
                  style={{
                    ...mono,
                    fontSize: 9.5,
                    color: item.id === "calendar" ? C.gold : C.mutedDim,
                    border: `1px solid ${item.id === "calendar" ? C.gold : C.border}`,
                    padding: "1px 5px",
                  }}
                >
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto px-4 py-4" style={{ borderTop: `1px solid ${C.border}` }}>
        <span style={{ ...mono, color: C.mutedDim, fontSize: 9.5, lineHeight: 1.6 }}>
          ENGINE v1.4.2
          <br />
          DUMMY DATA · DEMO MODE
        </span>
      </div>
    </aside>
  );
}

function MobileTabBar({ active, setActive }) {
  return (
    <nav
      className="flex lg:hidden items-center gap-1 px-2 py-2 overflow-x-auto no-scrollbar-x"
      style={{ borderBottom: `1px solid ${C.border}`, background: C.bg }}
    >
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.id;
        const Icon = item.icon;
        const badge = badgeFor(item.id);
        return (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className="flex items-center gap-1.5 px-3 py-2 flex-shrink-0"
            style={{
              background: isActive ? C.bgPanelAlt : "transparent",
              border: `1px solid ${isActive ? C.borderLight : "transparent"}`,
              cursor: "pointer",
            }}
          >
            <Icon size={13} style={{ color: isActive ? C.white : C.mutedDim }} />
            <span
              className="uppercase"
              style={{
                ...mono,
                fontSize: 10,
                letterSpacing: "0.05em",
                color: isActive ? C.white : C.muted,
                whiteSpace: "nowrap",
              }}
            >
              {item.label}
            </span>
            {badge !== null && (
              <span style={{ ...mono, fontSize: 9, color: item.id === "calendar" ? C.gold : C.mutedDim }}>
                {badge}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}

/* ============================================================================
   00 // GLOBAL HEADER
============================================================================ */

function GlobalHeader() {
  return (
    <header
      className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 flex-shrink-0"
      style={{ borderBottom: `1px solid ${C.border}`, background: C.bg }}
    >
      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
        <Activity size={18} strokeWidth={2} style={{ color: C.white }} />
        <span style={{ ...sans, color: C.white, fontWeight: 700, fontSize: 14, letterSpacing: "0.02em" }}>
          FX-FUNDAMENTAL <span className="hidden sm:inline" style={{ color: C.mutedDim, fontWeight: 500 }}>// ENGINE</span>
        </span>
        <div className="flex items-center gap-1.5 pl-2 sm:pl-3 ml-0 sm:ml-1" style={{ borderLeft: `1px solid ${C.border}` }}>
          <span className="heartbeat-dot" style={{ background: C.green }} />
          <span className="hidden sm:inline" style={{ ...mono, color: C.green, fontSize: 10.5, letterSpacing: "0.08em" }}>
            LIVE CONNECTED
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar-x">
        {CENTRAL_BANKS.map((cb, i) => (
          <React.Fragment key={cb.name}>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span style={{ ...mono, color: C.muted, fontSize: 11 }}>{cb.name}:</span>
              <span style={{ ...mono, color: ToneColor(cb.tone), fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>
                {cb.bias}
              </span>
            </div>
            {i < CENTRAL_BANKS.length - 1 && (
              <Circle size={4} fill={C.mutedDim} stroke="none" style={{ opacity: 0.6, flexShrink: 0 }} className="hidden sm:block" />
            )}
          </React.Fragment>
        ))}
      </div>
    </header>
  );
}

/* ============================================================================
   00 // OVERVIEW TAB
============================================================================ */

function OverviewCard({ item, onOpen }) {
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

function Overview({ setActiveTab, setFilter }) {
  const nextHighImpact = CALENDAR.find((c) => c.impact === "high");
  const latestNews = NEWS.slice(0, 4);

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
            {WATCHLIST.map((item) => (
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
            {latestNews.map((n, i) => {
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
            })}
          </div>
        </div>

        <div>
          <span style={{ ...mono, color: C.mutedDim, fontSize: 10.5, letterSpacing: "0.06em" }}>
            CENTRAL BANK BIAS
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mt-2">
            {CENTRAL_BANKS.map((cb) => (
              <div key={cb.name} className="p-3 flex flex-col gap-1" style={{ border: `1px solid ${C.border}` }}>
                <span style={{ ...mono, color: C.mutedDim, fontSize: 10 }}>{cb.name}</span>
                <span style={{ ...mono, color: ToneColor(cb.tone), fontSize: 12, fontWeight: 700 }}>{cb.bias}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   01 // MACRO WATCHLIST TAB
============================================================================ */

function WatchlistCard({ item, active, onClick }) {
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

function Watchlist({ selected, setSelected, setActiveTab }) {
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
        {WATCHLIST.map((item) => (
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

/* ============================================================================
   02 // HIGH-IMPACT ECONOMIC CALENDAR TAB
============================================================================ */

function CalendarCard({ row }) {
  const isHigh = row.impact === "high";
  return (
    <div
      className="p-3.5 flex flex-col gap-2"
      style={{
        border: `1px solid ${C.border}`,
        borderLeft: isHigh ? `2px solid ${C.gold}` : `2px solid transparent`,
        background: isHigh ? `${C.gold}0A` : C.bgPanel,
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CurrencyBadge code={row.currency} />
          <span style={{ ...mono, color: C.muted, fontSize: 11 }}>
            {row.time} {row.tz}
          </span>
        </div>
        <ImpactBadge impact={row.impact} />
      </div>
      <span style={{ ...sans, color: C.white, fontSize: 13, fontWeight: 600 }}>{row.event}</span>
      <div className="flex items-center gap-4">
        <span style={{ ...mono, color: C.mutedDim, fontSize: 10.5 }}>
          FCST <span style={{ color: C.white }}>{row.forecast}</span>
        </span>
        <span style={{ ...mono, color: C.mutedDim, fontSize: 10.5 }}>
          PREV <span style={{ color: C.muted }}>{row.previous}</span>
        </span>
      </div>
      <div className="flex items-start gap-1.5">
        {isHigh && <AlertTriangle size={12} style={{ color: C.gold, marginTop: 2, flexShrink: 0 }} />}
        <span style={{ ...sans, color: C.muted, fontSize: 11.5, lineHeight: 1.4 }}>{row.prediction}</span>
      </div>
    </div>
  );
}

function EconomicCalendar() {
  return (
    <div className="flex flex-col">
      <PageHeader
        index="02"
        title="Economic Calendar"
        subtitle="Scheduled macro data releases and central bank events, each paired with an automated impact prediction generated from historical reaction patterns."
        right={
          <span style={{ ...mono, color: C.mutedDim, fontSize: 10 }}>
            {CALENDAR.filter((c) => c.impact === "high").length} HIGH-IMPACT TODAY
          </span>
        }
      />

      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${C.border}` }}>
              {["TIME", "CCY", "EVENT", "FORECAST", "PREVIOUS", "AI PREDICTION / IMPACT ASSESSMENT"].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 sm:px-6 py-2"
                  style={{ ...mono, color: C.mutedDim, fontSize: 9.5, letterSpacing: "0.08em", whiteSpace: "nowrap" }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CALENDAR.map((row, idx) => {
              const isHigh = row.impact === "high";
              return (
                <tr
                  key={idx}
                  className="calendar-row"
                  style={{
                    borderBottom: `1px solid ${C.border}`,
                    borderLeft: isHigh ? `2px solid ${C.gold}` : "2px solid transparent",
                    background: isHigh ? `${C.gold}0A` : "transparent",
                  }}
                >
                  <td className="px-4 sm:px-6 py-2.5" style={{ ...mono, color: C.muted, fontSize: 11.5, whiteSpace: "nowrap" }}>
                    {row.time} <span style={{ color: C.mutedDim, fontSize: 9.5 }}>{row.tz}</span>
                  </td>
                  <td className="px-4 sm:px-6 py-2.5">
                    <CurrencyBadge code={row.currency} />
                  </td>
                  <td className="px-4 sm:px-6 py-2.5" style={{ ...sans, color: C.white, fontSize: 12.5, whiteSpace: "nowrap" }}>
                    {row.event}
                  </td>
                  <td className="px-4 sm:px-6 py-2.5" style={{ ...mono, color: C.white, fontSize: 11.5 }}>
                    {row.forecast}
                  </td>
                  <td className="px-4 sm:px-6 py-2.5" style={{ ...mono, color: C.mutedDim, fontSize: 11.5 }}>
                    {row.previous}
                  </td>
                  <td className="px-4 sm:px-6 py-2.5" style={{ minWidth: 320 }}>
                    <div className="flex items-start gap-1.5">
                      {isHigh && <AlertTriangle size={12} style={{ color: C.gold, marginTop: 2, flexShrink: 0 }} />}
                      <span style={{ ...sans, color: C.muted, fontSize: 11.5, lineHeight: 1.4 }}>{row.prediction}</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden flex flex-col gap-2.5 p-4">
        {CALENDAR.map((row, idx) => (
          <CalendarCard key={idx} row={row} />
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   03 // LIVE SENTIMENT STREAM & AGGREGATOR TAB
============================================================================ */

function NewsItem({ item }) {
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

function LiveSentimentStream({ filter, setFilter }) {
  const filtered = useMemo(() => (filter === "ALL" ? NEWS : NEWS.filter((n) => n.target === filter)), [filter]);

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

/* ============================================================================
   04 // CENTRAL BANK AGENT CHAT / OBSERVABILITY TAB
============================================================================ */

function ChatBubble({ msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} px-4 sm:px-6 py-1.5`}>
      <div
        className="px-3 py-2.5"
        style={{
          maxWidth: "88%",
          background: isUser ? C.bgPanelAlt : "transparent",
          border: `1px solid ${isUser ? C.borderLight : C.border}`,
        }}
      >
        {!isUser && (
          <div className="flex items-center gap-1.5 mb-1.5">
            <Sparkles size={11} style={{ color: C.gold }} />
            <span style={{ ...mono, color: C.gold, fontSize: 9.5, letterSpacing: "0.08em" }}>SENTIMENT AGENT</span>
          </div>
        )}
        {msg.text === "__BOE_SUMMARY__" ? (
          <div className="flex flex-col gap-1.5">
            <span style={{ ...sans, color: C.white, fontSize: 12, lineHeight: 1.5 }}>
              Summary of GBP-tagged coverage, trailing 14 days:
            </span>
            <ul className="flex flex-col gap-1.5 pl-3.5" style={{ listStyle: "disc" }}>
              {BOE_SUMMARY.map((line, i) => (
                <li key={i} style={{ ...sans, color: C.muted, fontSize: 11.5, lineHeight: 1.5 }}>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <span style={{ ...sans, color: isUser ? C.white : C.muted, fontSize: 12, lineHeight: 1.5 }}>{msg.text}</span>
        )}
      </div>
    </div>
  );
}

function CentralBankChat() {
  const [messages, setMessages] = useState(CHAT_SEED);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, thinking]);

  const handleSend = () => {
    const q = input.trim();
    if (!q) return;
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      setThinking(false);
      setMessages((m) => [
        ...m,
        {
          role: "agent",
          text:
            "Query received. Cross-referencing the archive for this window returns a mixed but slightly dovish-leaning tone; ask about a specific bank or currency (e.g. \"BOE\", \"Fed\", \"USD\") for a structured breakdown.",
        },
      ]);
    }, 900);
  };

  return (
    <div className="flex flex-col h-full min-h-0">
      <PageHeader
        index="04"
        title="Central Bank Agent"
        subtitle="Ask natural-language questions about the stored news archive and get a sourced, bulleted summary back."
        right={
          <span className="flex items-center gap-1.5">
            <Radio size={11} style={{ color: C.green }} />
            <span style={{ ...mono, color: C.mutedDim, fontSize: 10 }}>ARCHIVE QUERY</span>
          </span>
        }
      />
      <div ref={scrollRef} className="custom-scroll overflow-y-auto flex-1 min-h-0 py-2">
        {messages.map((m, i) => (
          <ChatBubble key={i} msg={m} />
        ))}
        {thinking && (
          <div className="flex justify-start px-4 sm:px-6 py-1.5">
            <div className="px-3 py-2.5" style={{ border: `1px solid ${C.border}` }}>
              <span style={{ ...mono, color: C.mutedDim, fontSize: 11 }} className="typing-dots">
                PROCESSING
              </span>
            </div>
          </div>
        )}
      </div>
      <div className="flex items-center gap-2 p-3 sm:p-4 flex-shrink-0" style={{ borderTop: `1px solid ${C.border}` }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Query the sentiment archive..."
          className="flex-1 px-3 py-2 outline-none min-w-0"
          style={{ ...sans, background: C.bgPanelAlt, border: `1px solid ${C.border}`, color: C.white, fontSize: 12 }}
        />
        <button
          onClick={handleSend}
          className="p-2 flex items-center justify-center flex-shrink-0"
          style={{ background: C.white, border: `1px solid ${C.white}`, cursor: "pointer" }}
        >
          <Send size={14} style={{ color: C.bg }} />
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
   ROOT
============================================================================ */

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
