from app.database import SessionLocal, engine, Base
from app.models import WatchlistPair, CalendarEvent, NewsItem, CentralBank, BondYield

def seed_db():
    print("Re-creating database tables...")
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        print("Seeding watchlist_pairs...")
        watchlist = [
            WatchlistPair(
                pair="EUR/USD",
                base="EUR",
                quote="USD",
                price="1.08420",
                change="+0.12%",
                up=True,
                sentiment=0.42,
                bias="BULLISH ACCELERATION",
                tone="green",
                volume="$142.3B",
                driver="ECB disinflation narrative intact, USD demand softening pre-NFP"
            ),
            WatchlistPair(
                pair="GBP/USD",
                base="GBP",
                quote="USD",
                price="1.26940",
                change="-0.08%",
                up=False,
                sentiment=-0.15,
                bias="NEUTRAL DRIFT",
                tone="gray",
                volume="$61.7B",
                driver="BOE cut priced at 78%, rhetoric split on dissent count"
            ),
            WatchlistPair(
                pair="USD/JPY",
                base="USD",
                quote="JPY",
                price="161.483",
                change="+0.34%",
                up=True,
                sentiment=0.68,
                bias="BULLISH ACCELERATION",
                tone="green",
                volume="$98.4B",
                driver="Yield differential widening, MoF verbal intervention ignored"
            ),
            WatchlistPair(
                pair="AUD/USD",
                base="AUD",
                quote="USD",
                price="0.65210",
                change="-0.41%",
                up=False,
                sentiment=-0.55,
                bias="BEARISH DRAG",
                tone="red",
                volume="$34.2B",
                driver="Iron ore weakness compounding RBA pause expectations"
            )
        ]
        db.add_all(watchlist)

        print("Seeding calendar_events...")
        calendar = [
            CalendarEvent(
                time="08:30", tz="EST", currency="USD", event="Non-Farm Payrolls",
                forecast="185K", previous="206K", impact="high",
                prediction="Undershoot likely to pressure USD; prior-month revision is the real swing factor."
            ),
            CalendarEvent(
                time="08:30", tz="EST", currency="USD", event="Unemployment Rate",
                forecast="4.0%", previous="4.0%", impact="high",
                prediction="Stable print expected; limited independent reaction absent a payrolls surprise."
            ),
            CalendarEvent(
                time="10:00", tz="EST", currency="EUR", event="CPI MoM (Flash)",
                forecast="0.3%", previous="0.2%", impact="medium",
                prediction="In-line reading keeps ECB on its current hold trajectory into Q3."
            ),
            CalendarEvent(
                time="19:50", tz="EST", currency="JPY", event="BOJ Summary of Opinions",
                forecast="—", previous="—", impact="high",
                prediction="Rhetoric parsing points to continuity of dovish forward guidance, yen-negative."
            ),
            CalendarEvent(
                time="02:00", tz="EST", currency="GBP", event="BOE Rate Decision",
                forecast="5.00%", previous="5.25%", impact="high",
                prediction="25bp cut priced at 78%; hawkish dissent count is the key swing variable."
            ),
            CalendarEvent(
                time="21:30", tz="EST", currency="AUD", event="Employment Change",
                forecast="22.0K", previous="-6.6K", impact="medium",
                prediction="Rebound likely; reinforces RBA hold bias if consensus is met or beaten."
            ),
            CalendarEvent(
                time="05:00", tz="EST", currency="EUR", event="ECB Lagarde Speech",
                forecast="—", previous="—", impact="low",
                prediction="Scheduled remarks at a banking conference; low probability of new guidance."
            )
        ]
        db.add_all(calendar)

        print("Seeding news_items...")
        news = [
            NewsItem(
                time="14:32:07", tz="UTC", source="Reuters",
                headline="Fed's Waller signals patience on rate cuts amid sticky services inflation",
                summary="Hawkish repricing risk as core services CPI proves stickier than the Fed's 2% path assumes.",
                impact="High", target="USD", sentiment=0.61
            ),
            NewsItem(
                time="14:11:52", tz="UTC", source="Bloomberg",
                headline="ECB's Lagarde: incoming data broadly consistent with the disinflation path",
                summary="Language reiterates prior guidance; desk reads this as a non-event for near-term EUR positioning.",
                impact="Medium", target="EUR", sentiment=0.05
            ),
            NewsItem(
                time="13:47:19", tz="UTC", source="Bloomberg RSS",
                headline="BOE's Bailey hints at a gradual and careful approach to further cuts",
                summary="Softer easing path than money markets had priced, trimming near-term GBP downside.",
                impact="High", target="GBP", sentiment=-0.22
            ),
            NewsItem(
                time="13:22:44", tz="UTC", source="Nikkei Wire",
                headline="Japan officials issue fresh verbal warning as yen weakness accelerates past 161",
                summary="Third verbal intervention this week; market continues to fade the rhetoric absent spot action.",
                impact="High", target="JPY", sentiment=-0.48
            ),
            NewsItem(
                time="12:58:03", tz="UTC", source="AFR",
                headline="RBA minutes show board debated further hikes before opting to hold",
                summary="Hawkish-hold framing keeps AUD carry appeal intact despite broader risk-off tone.",
                impact="Medium", target="AUD", sentiment=0.18
            ),
            NewsItem(
                time="12:30:11", tz="UTC", source="Reuters",
                headline="US Treasury yields climb across the curve as payrolls print looms",
                summary="10-year yield extends gains, underpinning short-term USD strength into the release.",
                impact="Low", target="USD", sentiment=0.31
            ),
            NewsItem(
                time="12:04:38", tz="UTC", source="Bloomberg",
                headline="Eurozone composite PMI slips below the 50 contraction threshold",
                summary="Broad-based softness across manufacturing and services adds to the ECB's dovish case.",
                impact="High", target="EUR", sentiment=-0.39
            ),
            NewsItem(
                time="11:41:57", tz="UTC", source="Reuters",
                headline="Australian retail sales beat expectations on discretionary spending rebound",
                summary="Consumption resilience further narrows the case for an imminent RBA cut cycle.",
                impact="Medium", target="AUD", sentiment=0.27
            ),
            NewsItem(
                time="11:15:29", tz="UTC", source="Financial Times",
                headline="UK gilt yields fall after softer-than-expected wage growth data",
                summary="Labor market cooling gives the BOE more room to proceed with a gradual cut path.",
                impact="Medium", target="GBP", sentiment=-0.19
            ),
            NewsItem(
                time="10:52:06", tz="UTC", source="Bloomberg RSS",
                headline="BOJ's Ueda declines to commit to a timeline for further policy normalization",
                summary="Vague sequencing language read as dovish-leaning, keeping carry trades supported.",
                impact="High", target="JPY", sentiment=-0.33
            )
        ]
        db.add_all(news)

        print("Seeding central_banks...")
        banks = [
            CentralBank(name="FED", bias="HAWKISH", tone="gold", rate="5.50%"),
            CentralBank(name="ECB", bias="NEUTRAL", tone="gray", rate="4.25%"),
            CentralBank(name="BOJ", bias="DOVISH", tone="red", rate="0.25%"),
            CentralBank(name="BOE", bias="HAWKISH-LEAN", tone="gold", rate="5.00%"),
            CentralBank(name="RBA", bias="NEUTRAL", tone="gray", rate="4.35%")
        ]
        db.add_all(banks)

        print("Seeding bond_yields...")
        yields = [
            BondYield(country="US", symbol="US10Y", name="U.S. 10-Year Bond", yield_value="4.579%"),
            BondYield(country="DE", symbol="DE10Y", name="German 10-Year Bund", yield_value="3.082%"),
            BondYield(country="GB", symbol="GB10Y", name="U.K. 10-Year Gilt", yield_value="4.951%"),
            BondYield(country="JP", symbol="JP10Y", name="Japan 10-Year JGB", yield_value="2.885%"),
            BondYield(country="AU", symbol="AU10Y", name="Australia 10-Year Bond", yield_value="4.897%")
        ]
        db.add_all(yields)

        db.commit()
        print("Database seeded successfully!")
    except Exception as e:
        db.rollback()
        print(f"Error seeding database: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_db()
