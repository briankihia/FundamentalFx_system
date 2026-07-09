import feedparser
import datetime
import requests
import json
from bs4 import BeautifulSoup
from sqlalchemy.orm import Session
from ..models import NewsItem, WatchlistPair, CalendarEvent, BondYield
from .analyzer import analyze_article, generate_calendar_prediction

PAIRS_FEEDS = {
    "EUR/USD": ("EURUSD", "https://finance.yahoo.com/rss/headline?s=EURUSD=X"),
    "GBP/USD": ("GBPUSD", "https://finance.yahoo.com/rss/headline?s=GBPUSD=X"),
    "USD/JPY": ("USDJPY", "https://finance.yahoo.com/rss/headline?s=USDJPY=X"),
    "AUD/USD": ("AUDUSD", "https://finance.yahoo.com/rss/headline?s=AUDUSD=X"),
}

BOND_COUNTRIES = {
    "US10Y": ("US", "U.S. 10-Year Bond"),
    "DE10Y": ("DE", "German 10-Year Bund"),
    "GB10Y": ("GB", "U.K. 10-Year Gilt"),
    "JP10Y": ("JP", "Japan 10-Year JGB"),
    "AU10Y": ("AU", "Australia 10-Year Bond"),
}

def ingest_bond_yields(db: Session):
    try:
        print("Ingesting live bond yields from CNBC Quote API...")
        headers = {'User-Agent': 'Mozilla/5.0'}
        url = "https://quote.cnbc.com/quote-html-webservice/quote.htm?symbols=US10Y|DE10Y|GB10Y|JP10Y|AU10Y&requestMethod=quick&noform=1&exthrs=0&output=json"
        res = requests.get(url, headers=headers)
        if res.status_code != 200:
            print(f"Failed to fetch bond yields: HTTP {res.status_code}")
            return
            
        data = res.json()
        quotes = data.get("QuickQuoteResult", {}).get("QuickQuote", [])
        
        for q in quotes:
            symbol = q.get("symbol")
            last_price = q.get("last")
            if not symbol or not last_price:
                continue
                
            country_code, name = BOND_COUNTRIES.get(symbol, (symbol[:2], symbol))
            
            # Find and update or create
            db_yield = db.query(BondYield).filter(BondYield.country == country_code).first()
            if db_yield:
                db_yield.yield_value = f"{float(last_price):.3f}%"
            else:
                new_yield = BondYield(
                    country=country_code,
                    symbol=symbol,
                    name=name,
                    yield_value=f"{float(last_price):.3f}%"
                )
                db.add(new_yield)
        db.commit()
        print("Bond yields updated successfully!")
    except Exception as e:
        print(f"Error ingesting bond yields: {e}")

def ingest_calendar(db: Session):
    try:
        print("Ingesting live Economic Calendar from Investing.com...")
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept-Language': 'en-US,en;q=0.9'
        }
        res = requests.get('https://www.investing.com/economic-calendar/', headers=headers)
        if res.status_code != 200:
            print(f"Failed to fetch calendar page: HTTP {res.status_code}")
            return
            
        soup = BeautifulSoup(res.text, 'html.parser')
        script = soup.find('script', id='__NEXT_DATA__')
        if not script:
            print("NextJS script block not found in calendar page HTML.")
            return
            
        data = json.loads(script.string)
        store = data['props']['pageProps']['state'].get('economicCalendarStore', {})
        events_by_date = store.get('calendarEventsByDate', {})
        
        # Collect events for major currencies
        major_currencies = {'USD', 'EUR', 'GBP', 'JPY', 'AUD'}
        new_events = []
        
        # Sort dates to process in chronological order
        dates = sorted(events_by_date.keys())
        
        for d in dates[:2]:
            events = events_by_date[d]
            for e in events:
                currency = e.get('currency', '')
                if currency in major_currencies:
                    time_iso = e.get('time', '')
                    time_part = time_iso.split('T')[1][:5] if 'T' in time_iso else '—'
                    
                    event_name = e.get('eventLong', e.get('event', ''))
                    importance = e.get('importance', '1')
                    impact = "high" if importance == '3' else "medium" if importance == '2' else "low"
                    
                    forecast = e.get('forecast') or '—'
                    previous = e.get('previous') or '—'
                    
                    if not event_name:
                        continue
                        
                    prediction = generate_calendar_prediction(event_name, forecast, previous, currency)
                    
                    new_events.append(CalendarEvent(
                        time=time_part,
                        tz="UTC",
                        currency=currency,
                        event=event_name,
                        forecast=str(forecast),
                        previous=str(previous),
                        impact=impact,
                        prediction=prediction
                    ))
                    
        if new_events:
            print(f"Found {len(new_events)} major economic events. Updating database...")
            db.query(CalendarEvent).delete()
            db.add_all(new_events)
            db.commit()
            print("Economic Calendar updated successfully!")
    except Exception as e:
        print(f"Error ingesting economic calendar: {e}")

def ingest_all_feeds(db: Session) -> int:
    new_articles_count = 0

    # 1. Ingest economic calendar and bond yields
    ingest_calendar(db)
    ingest_bond_yields(db)

    # 2. Ingest RSS feeds
    for pair_name, (ticker, feed_url) in PAIRS_FEEDS.items():
        try:
            print(f"Fetching RSS feed for {pair_name} from: {feed_url}")
            feed = feedparser.parse(feed_url)
            
            # Find the pair in the database
            db_pair = db.query(WatchlistPair).filter(WatchlistPair.pair == pair_name).first()
            if not db_pair:
                continue

            entries = feed.entries[:5]
            pair_sentiments = []
            
            for entry in entries:
                headline = getattr(entry, "title", "")
                summary = getattr(entry, "description", "") or getattr(entry, "summary", "")
                
                existing = db.query(NewsItem).filter(NewsItem.headline == headline).first()
                if existing:
                    pair_sentiments.append(existing.sentiment)
                    continue

                now = datetime.datetime.now()
                time_str = now.strftime("%H:%M:%S")
                tz_str = "UTC"

                analysis = analyze_article(headline, summary, default_target=db_pair.base)
                
                new_item = NewsItem(
                    time=time_str,
                    tz=tz_str,
                    source="Yahoo Finance",
                    headline=headline,
                    summary=analysis["summary"],
                    impact=analysis["impact"],
                    target=analysis["target"],
                    sentiment=analysis["sentiment"]
                )
                db.add(new_item)
                db.commit()
                db.refresh(new_item)
                
                pair_sentiments.append(analysis["sentiment"])
                new_articles_count += 1
            
            relevant_news = db.query(NewsItem).filter(
                (NewsItem.target == db_pair.base) | (NewsItem.target == db_pair.quote)
            ).order_by(NewsItem.id.desc()).limit(15).all()

            if relevant_news:
                avg_sentiment = sum(n.sentiment for n in relevant_news) / len(relevant_news)
                db_pair.sentiment = round(avg_sentiment, 2)
                
                if db_pair.sentiment > 0.15:
                    db_pair.bias = "BULLISH ACCELERATION"
                    db_pair.tone = "green"
                    db_pair.up = True
                elif db_pair.sentiment < -0.15:
                    db_pair.bias = "BEARISH DRAG"
                    db_pair.tone = "red"
                    db_pair.up = False
                else:
                    db_pair.bias = "NEUTRAL DRIFT"
                    db_pair.tone = "gray"

                price_f = float(db_pair.price.replace(",", ""))
                import random
                change_pct = (random.random() - 0.5) * 0.001
                new_price = price_f * (1 + change_pct)
                decimals = len(db_pair.price.split(".")[1]) if "." in db_pair.price else 4
                db_pair.price = f"{new_price:,.{decimals}f}"
                db_pair.change = f"{'+' if change_pct >= 0 else ''}{change_pct*100:+.2f}%"

                if relevant_news:
                    db_pair.driver = relevant_news[0].summary

                db.commit()

        except Exception as e:
            print(f"Error ingesting feed for {pair_name}: {e}")

    return new_articles_count
