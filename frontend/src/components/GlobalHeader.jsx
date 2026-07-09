import React from "react";
import { Activity, Circle } from "lucide-react";
import { C, mono, sans, CENTRAL_BANKS } from "../constants/forexData";
import { ToneColor } from "./Common";

export default function GlobalHeader() {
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
