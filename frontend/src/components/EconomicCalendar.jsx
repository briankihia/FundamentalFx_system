import React from "react";
import { AlertTriangle } from "lucide-react";
import { C, mono, sans } from "../constants/forexData";
import { PageHeader, ImpactBadge, CurrencyBadge } from "./Common";

export function CalendarCard({ row }) {
  const isHigh = row.impact === "high" || row.impact === "High";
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

export default function EconomicCalendar({ calendar = [] }) {
  return (
    <div className="flex flex-col">
      <PageHeader
        index="02"
        title="Economic Calendar"
        subtitle="Scheduled macro data releases and central bank events, each paired with an automated impact prediction generated from historical reaction patterns."
        right={
          <span style={{ ...mono, color: C.mutedDim, fontSize: 10 }}>
            {calendar.filter((c) => c.impact === "high" || c.impact === "High").length} HIGH-IMPACT TODAY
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
            {calendar.map((row, idx) => {
              const isHigh = row.impact === "high" || row.impact === "High";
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
        {calendar.map((row, idx) => (
          <CalendarCard key={idx} row={row} />
        ))}
      </div>
    </div>
  );
}
