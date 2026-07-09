from sqlalchemy.orm import Session
from sqlalchemy import or_
from .models import WatchlistPair, CalendarEvent, NewsItem, CentralBank, BondYield
from .config import GEMINI_API_KEY
import google.generativeai as genai

def get_watchlist_pairs(db: Session):
    return db.query(WatchlistPair).all()

def get_calendar_events(db: Session):
    return db.query(CalendarEvent).order_by(CalendarEvent.id.asc()).all()

def get_news_items(db: Session, limit: int = 20, target: str = "ALL"):
    query = db.query(NewsItem)
    if target != "ALL":
        query = query.filter(NewsItem.target == target)
    return query.order_by(NewsItem.id.desc()).limit(limit).all()

def get_central_banks(db: Session):
    return db.query(CentralBank).all()

def get_bond_yields(db: Session):
    return db.query(BondYield).all()

def get_chat_response(db: Session, user_query: str) -> str:
    # 1. Keyword-based extraction for SQLite RAG
    keywords = []
    query_lower = user_query.lower()
    
    if any(k in query_lower for k in ["fed", "federal reserve", "usd", "powell", "waller", "dollar"]):
        keywords.extend(["fed", "reserve", "usd", "powell", "waller"])
    if any(k in query_lower for k in ["boe", "bank of england", "gbp", "bailey", "pound", "gilt"]):
        keywords.extend(["boe", "england", "gbp", "bailey", "gilt"])
    if any(k in query_lower for k in ["ecb", "european central bank", "eur", "lagarde", "euro"]):
        keywords.extend(["ecb", "european", "eur", "lagarde", "euro"])
    if any(k in query_lower for k in ["boj", "bank of japan", "jpy", "ueda", "yen"]):
        keywords.extend(["boj", "japan", "jpy", "ueda", "yen"])
    if any(k in query_lower for k in ["rba", "reserve bank of australia", "aud", "aussie"]):
        keywords.extend(["rba", "australia", "aud"])

    # Query matching articles
    query = db.query(NewsItem)
    if keywords:
        filters = [NewsItem.headline.ilike(f"%{kw}%") | NewsItem.summary.ilike(f"%{kw}%") for kw in keywords]
        query = query.filter(or_(*filters))
    
    articles = query.order_by(NewsItem.id.desc()).limit(8).all()
    
    # If no specific central bank articles are found, get latest articles
    if not articles:
        articles = db.query(NewsItem).order_by(NewsItem.id.desc()).limit(5).all()
        
    if not articles:
        return "I searched the news archive but the database is currently empty. Try seeding the database first or triggering an RSS ingestion."

    # 2. Generation using Gemini (if key exists)
    if GEMINI_API_KEY:
        try:
            genai.configure(api_key=GEMINI_API_KEY)
            model = genai.GenerativeModel("gemini-1.5-flash")
            
            context = "\n".join([
                f"- [{a.source} {a.time}] {a.headline}: {a.summary} (Sentiment: {a.sentiment:+})" 
                for a in articles
            ])
            
            prompt = f"""
You are an expert Forex Fundamental Analyst. Based on the following retrieved news articles, write a concise, bulleted answer to the user's query.
User Query: {user_query}

Retrieved News Context:
{context}

Answer formatting rules:
- Keep it professional, objective, and concise.
- Use markdown formatting with bullet points.
- Cite sources (e.g. Reuters, Bloomberg) based on the context.
- Present summary scores or general sentiment direction where applicable.
"""
            response = model.generate_content(prompt)
            return response.text.strip()
        except Exception as e:
            print(f"Gemini RAG failed: {e}. Falling back to rule-based RAG.")
            
    # 3. Fallback rule-based RAG formatting
    avg_sentiment = sum(a.sentiment for a in articles) / len(articles)
    direction = "bullish" if avg_sentiment > 0.15 else "bearish" if avg_sentiment < -0.15 else "neutral"
    sources = list(set(a.source for a in articles))
    
    bullets = [
        f"Average sentiment score for matching items is {avg_sentiment:+.2f} ({direction}-leaning) based on {len(articles)} archived articles.",
        f"Latest headline: \"{articles[0].headline}\" ({articles[0].source}).",
        f"Sources scanned: {', '.join(sources)}.",
        f"Key driver: {articles[0].summary}"
    ]
    
    res_text = f"Summary of coverage extracted from local SQLite archive:\n\n"
    for b in bullets:
        res_text += f"- {b}\n"
    return res_text
