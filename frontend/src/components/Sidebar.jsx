import React from "react";
import { C, mono, sans, NAV_ITEMS } from "../constants/forexData";

function badgeFor(id, calendar, news) {
  if (id === "calendar") return calendar.filter((c) => c.impact === "high" || c.impact === "High").length;
  if (id === "stream") return news.length;
  return null;
}

export default function Sidebar({ active, setActive, calendar = [], news = [] }) {
  return (
    <aside
      className="hidden lg:flex flex-col flex-shrink-0"
      style={{ width: 216, borderRight: `1px solid ${C.border}`, background: C.bg }}
    >
      <nav className="flex flex-col py-2">
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          const Icon = item.icon;
          const badge = badgeFor(item.id, calendar, news);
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
          SQLITE vectorDB · LIVE
        </span>
      </div>
    </aside>
  );
}
