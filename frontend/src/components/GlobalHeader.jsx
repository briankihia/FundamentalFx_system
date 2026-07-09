import React from "react";
import { Activity, Circle } from "lucide-react";
import { C, mono, sans } from "../constants/forexData";
import { ToneColor } from "./Common";

export default function GlobalHeader({ cbBiases = [], triggerIngestion, isSyncing }) {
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
          <button 
            onClick={triggerIngestion}
            disabled={isSyncing}
            className="ml-2 px-1.5 py-0.5 text-center"
            style={{ 
              ...mono, 
              fontSize: 9, 
              color: isSyncing ? C.mutedDim : C.white, 
              border: `1px solid ${isSyncing ? C.border : C.muted}`, 
              cursor: isSyncing ? "not-allowed" : "pointer",
              background: "transparent"
            }}
          >
            {isSyncing ? "SYNCING..." : "SYNC RSS"}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar-x">
        {cbBiases.map((cb, i) => (
          <React.Fragment key={cb.name}>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span style={{ ...mono, color: C.muted, fontSize: 11 }}>{cb.name}:</span>
              <span style={{ ...mono, color: ToneColor(cb.tone), fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>
                {cb.bias} <span style={{ color: C.mutedDim, fontWeight: 500 }}>({cb.rate})</span>
              </span>
            </div>
            {i < cbBiases.length - 1 && (
              <Circle size={4} fill={C.mutedDim} stroke="none" style={{ opacity: 0.6, flexShrink: 0 }} className="hidden sm:block" />
            )}
          </React.Fragment>
        ))}
      </div>
    </header>
  );
}
