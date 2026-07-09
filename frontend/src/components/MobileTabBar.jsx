import React from "react";
import { C, mono, NAV_ITEMS } from "../constants/forexData";

function badgeFor(id, calendar, news) {
  if (id === "calendar") return calendar.filter((c) => c.impact === "high" || c.impact === "High").length;
  if (id === "stream") return news.length;
  return null;
}

export default function MobileTabBar({ active, setActive, calendar = [], news = [] }) {
  return (
    <nav
      className="flex lg:hidden items-center gap-1 px-2 py-2 overflow-x-auto no-scrollbar-x"
      style={{ borderBottom: `1px solid ${C.border}`, background: C.bg }}
    >
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.id;
        const Icon = item.icon;
        const badge = badgeFor(item.id, calendar, news);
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
