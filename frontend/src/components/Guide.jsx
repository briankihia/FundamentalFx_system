import React from "react";
import { BookOpen, Info, HelpCircle, Compass, Database, TrendingUp, Sparkles, DollarSign } from "lucide-react";
import { C, mono, sans } from "../constants/forexData";
import { PageHeader } from "./Common";

export default function Guide() {
  return (
    <div className="flex flex-col">
      <PageHeader
        index="05"
        title="System Guide & Macro Glossary"
        subtitle="Complete manual explaining the Forex Fundamental Engine architecture, interactive components, and macroeconomic terminology."
      />

      <div className="p-4 sm:p-6 flex flex-col gap-8 max-w-4xl">
        {/* Section 1: How the System Works */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center gap-2" style={{ borderBottom: `1px solid ${C.border}`, paddingBottom: 8 }}>
            <Compass size={18} style={{ color: C.white }} />
            <span style={{ ...sans, color: C.white, fontSize: 14, fontWeight: 700, letterSpacing: "0.02em" }}>
              1. SYSTEM ARCHITECTURE & DATA FLOW
            </span>
          </div>
          <p style={{ ...sans, color: C.muted, fontSize: 13, lineHeight: 1.6 }}>
            This system is a **Forex Fundamental Analysis Dashboard** that automates the collection, structuring, and sentiment scoring of macroeconomic data. Unlike simple calendar scrapers, it uses an advanced pipeline to build a real-time fundamental picture:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mt-2">
            <div className="p-4 flex flex-col gap-2" style={{ background: C.bgPanel, border: `1px solid ${C.border}` }}>
              <Database size={20} style={{ color: C.green }} />
              <span style={{ ...sans, color: C.white, fontWeight: 600, fontSize: 12.5 }}>Data Ingestion</span>
              <span style={{ ...sans, color: C.muted, fontSize: 11.5, lineHeight: 1.5 }}>
                Parses live RSS feeds from financial outlets (Reuters, Bloomberg, Yahoo Finance) and parses Next.js JSON structures directly from Investing.com.
              </span>
            </div>
            <div className="p-4 flex flex-col gap-2" style={{ background: C.bgPanel, border: `1px solid ${C.border}` }}>
              <TrendingUp size={20} style={{ color: C.gold }} />
              <span style={{ ...sans, color: C.white, fontWeight: 600, fontSize: 12.5 }}>Sentiment Engine</span>
              <span style={{ ...sans, color: C.muted, fontSize: 11.5, lineHeight: 1.5 }}>
                Scores all articles from <code style={{ ...mono, color: C.red }}>-1.00</code> (highly bearish) to <code style={{ ...mono, color: C.green }}>+1.00</code> (highly bullish) using Gemini AI or rule-based semantic mapping.
              </span>
            </div>
            <div className="p-4 flex flex-col gap-2" style={{ background: C.bgPanel, border: `1px solid ${C.border}` }}>
              <Sparkles size={20} style={{ color: C.white }} />
              <span style={{ ...sans, color: C.white, fontWeight: 600, fontSize: 12.5 }}>RAG Chat Agent</span>
              <span style={{ ...sans, color: C.muted, fontSize: 11.5, lineHeight: 1.5 }}>
                Enables natural language search over the local SQLite database, matching relevant news context to answer fundamental trading queries instantly.
              </span>
            </div>
          </div>
        </section>

        {/* Section 2: Dashboard Tabs Explained */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center gap-2" style={{ borderBottom: `1px solid ${C.border}`, paddingBottom: 8 }}>
            <BookOpen size={18} style={{ color: C.white }} />
            <span style={{ ...sans, color: C.white, fontSize: 14, fontWeight: 700, letterSpacing: "0.02em" }}>
              2. TAB COMPONENT MANUAL
            </span>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span style={{ ...mono, color: C.white, fontSize: 12, fontWeight: 700 }}>00. Overview</span>
              <span style={{ ...sans, color: C.muted, fontSize: 12.5, lineHeight: 1.5 }}>
                The landing deck. It lists current watchlist pricing, the next scheduled high-impact economic release with AI commentary, the 4 latest sentiment headlines, active central bank policy rates, and live government bond yields.
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span style={{ ...mono, color: C.white, fontSize: 12, fontWeight: 700 }}>01. Watchlist</span>
              <span style={{ ...sans, color: C.muted, fontSize: 12.5, lineHeight: 1.5 }}>
                Focuses on specific currency pairs. It tracks trading volumes, average rolling sentiment score over the past week, dynamic bias state, and displays a summary of the single largest driver currently impacting that pair.
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span style={{ ...mono, color: C.white, fontSize: 12, fontWeight: 700 }}>02. Calendar</span>
              <span style={{ ...sans, color: C.muted, fontSize: 12.5, lineHeight: 1.5 }}>
                Tracks scheduled macroeconomic releases. Each event displays the currency, expected forecast, previous month's value, actual print (if released), and an automated impact analysis predicting how the market will respond.
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span style={{ ...mono, color: C.white, fontSize: 12, fontWeight: 700 }}>03. Sentiment Stream</span>
              <span style={{ ...sans, color: C.muted, fontSize: 12.5, lineHeight: 1.5 }}>
                A scrolling list of all ingested RSS articles. Displays the publication timestamp, source outlet, headline summary, target currency, and the sentiment score assigned to that headline by the analysis engine.
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span style={{ ...mono, color: C.white, fontSize: 12, fontWeight: 700 }}>04. AI Agent (RAG Chat)</span>
              <span style={{ ...sans, color: C.muted, fontSize: 12.5, lineHeight: 1.5 }}>
                A fundamental research terminal. You type questions about central banks, market sentiment, or trends. The AI automatically queries the SQLite database, extracts the relevant context, and provides structured answers.
              </span>
            </div>
          </div>
        </section>

        {/* Section 3: Macro Glossary */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center gap-2" style={{ borderBottom: `1px solid ${C.border}`, paddingBottom: 8 }}>
            <DollarSign size={18} style={{ color: C.white }} />
            <span style={{ ...sans, color: C.white, fontSize: 14, fontWeight: 700, letterSpacing: "0.02em" }}>
              3. MACROECONOMIC KEYWORDS & CONCEPTS
            </span>
          </div>
          <div className="flex flex-col gap-4">
            <div className="p-4" style={{ background: C.bgPanel, border: `1px solid ${C.border}` }}>
              <div className="flex items-center gap-2 mb-1.5">
                <Info size={14} style={{ color: C.green }} />
                <span style={{ ...mono, color: C.white, fontSize: 12.5, fontWeight: 700 }}>Interest Rates / Policy Rates</span>
              </div>
              <span style={{ ...sans, color: C.muted, fontSize: 12.5, lineHeight: 1.6, display: "block" }}>
                The rate set by a country's Central Bank (e.g. the Federal Reserve for the USD). It is the single most powerful driver in forex. **High interest rates attract foreign capital** seeking yield, which strengthens the currency. Low interest rates cause capital outflow, weakening the currency.
              </span>
            </div>

            <div className="p-4" style={{ background: C.bgPanel, border: `1px solid ${C.border}` }}>
              <div className="flex items-center gap-2 mb-1.5">
                <Info size={14} style={{ color: C.gold }} />
                <span style={{ ...mono, color: C.white, fontSize: 12.5, fontWeight: 700 }}>10-Year Government Bond Yields</span>
              </div>
              <span style={{ ...sans, color: C.muted, fontSize: 12.5, lineHeight: 1.6, display: "block" }}>
                The yield paid on a nation's 10-year government debt. It represents the market's long-term expectation of inflation and economic growth. **When bond yields rise, it indicates tight credit conditions and usually strengthens the currency.** Forex traders compare spreads (e.g. US10Y minus German DE10Y) to gauge EUR/USD direction.
              </span>
            </div>

            <div className="p-4" style={{ background: C.bgPanel, border: `1px solid ${C.border}` }}>
              <div className="flex items-center gap-2 mb-1.5">
                <Info size={14} style={{ color: C.white }} />
                <span style={{ ...mono, color: C.white, fontSize: 12.5, fontWeight: 700 }}>Hawkish vs. Dovish Policy</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-2">
                <div className="p-3" style={{ border: `1px solid ${C.borderLight}`, background: C.bg }}>
                  <span style={{ ...mono, color: C.gold, fontSize: 11.5, fontWeight: 700 }}>HAWKISH</span>
                  <span style={{ ...sans, color: C.muted, fontSize: 11.5, lineHeight: 1.5, display: "block", marginTop: 4 }}>
                    Fears inflation. Favors raising interest rates or keeping them high to cool the economy. Highly bullish for the currency.
                  </span>
                </div>
                <div className="p-3" style={{ border: `1px solid ${C.borderLight}`, background: C.bg }}>
                  <span style={{ ...mono, color: C.red, fontSize: 11.5, fontWeight: 700 }}>DOVISH</span>
                  <span style={{ ...sans, color: C.muted, fontSize: 11.5, lineHeight: 1.5, display: "block", marginTop: 4 }}>
                    Fears recessions or low growth. Favors cutting interest rates or using quantitative easing to stimulate spending. Bearish for the currency.
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4" style={{ background: C.bgPanel, border: `1px solid ${C.border}` }}>
              <div className="flex items-center gap-2 mb-1.5">
                <Info size={14} style={{ color: C.muted }} />
                <span style={{ ...mono, color: C.white, fontSize: 12.5, fontWeight: 700 }}>Sentiment Bias States</span>
              </div>
              <div className="flex flex-col gap-2 mt-2">
                <div className="flex gap-4">
                  <span style={{ ...mono, color: C.green, fontSize: 11.5, fontWeight: 700, width: 140, flexShrink: 0 }}>BULLISH ACCELERATION</span>
                  <span style={{ ...sans, color: C.muted, fontSize: 11.5, lineHeight: 1.4 }}>
                    Assigned when positive sentiment scored articles heavily dominate the news feed (average weekly sentiment exceeds <code style={{ ...mono, color: C.green }}>+0.15</code>).
                  </span>
                </div>
                <div className="flex gap-4" style={{ borderTop: `1px solid ${C.border}`, paddingTop: 8 }}>
                  <span style={{ ...mono, color: C.red, fontSize: 11.5, fontWeight: 700, width: 140, flexShrink: 0 }}>BEARISH DRAG</span>
                  <span style={{ ...sans, color: C.muted, fontSize: 11.5, lineHeight: 1.4 }}>
                    Assigned when negative articles dominate the news feed, placing persistent pressure on the currency (average sentiment falls below <code style={{ ...mono, color: C.red }}>-0.15</code>).
                  </span>
                </div>
                <div className="flex gap-4" style={{ borderTop: `1px solid ${C.border}`, paddingTop: 8 }}>
                  <span style={{ ...mono, color: C.muted, fontSize: 11.5, fontWeight: 700, width: 140, flexShrink: 0 }}>NEUTRAL DRIFT</span>
                  <span style={{ ...sans, color: C.muted, fontSize: 11.5, lineHeight: 1.4 }}>
                    Indicates balanced or quiet market news where positive and negative elements cancel each other out.
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4" style={{ background: C.bgPanel, border: `1px solid ${C.border}` }}>
              <div className="flex items-center gap-2 mb-1.5">
                <Info size={14} style={{ color: C.white }} />
                <span style={{ ...mono, color: C.white, fontSize: 12.5, fontWeight: 700 }}>Actual vs. Forecast vs. Previous</span>
              </div>
              <span style={{ ...sans, color: C.muted, fontSize: 12.5, lineHeight: 1.6, display: "block" }}>
                Macro economic calendar events compare three figures:
                <br />
                1. **Actual**: The real figure just released.
                <br />
                2. **Forecast**: The consensus expectation of economists.
                <br />
                3. **Previous**: The previous month's release.
                <br />
                **Deviations drive the market:** If an inflation print (CPI) is forecast to be 2.0% but comes out at **2.5% (Actual)**, this is a massive hawkish surprise that will cause an immediate upward spike in the currency.
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
