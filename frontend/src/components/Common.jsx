import React from "react";
import { AlertTriangle, Clock, TrendingUp, TrendingDown, Minus, Search, X } from "lucide-react";
import { C, mono, sans, CURRENCIES } from "../constants/forexData";

export function ToneColor(tone) {
  if (tone === "green") return C.green;
  if (tone === "red") return C.red;
  if (tone === "gold") return C.gold;
  return C.muted;
}

export function PageHeader({ index, title, subtitle, right }) {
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

export function SentimentMeter({ value, width = 72 }) {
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

export function ImpactBadge({ impact }) {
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

export function CurrencyBadge({ code }) {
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

export function CurrencyFilterChips({ value, onChange }) {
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
