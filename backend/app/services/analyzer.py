import json
import google.generativeai as genai
from ..config import GEMINI_API_KEY

def analyze_fallback(headline: str, summary: str, default_target: str = "USD") -> dict:
    headline_lower = headline.lower()
    summary_lower = summary.lower()
    text = headline_lower + " " + summary_lower

    # Target currency detection
    target = default_target
    if any(k in text for k in ["fed", "usd", "us ", "united states", "treasury", "waller", "payrolls"]):
        target = "USD"
    elif any(k in text for k in ["ecb", "eur", "euro", "eurozone", "lagarde"]):
        target = "EUR"
    elif any(k in text for k in ["boe", "gbp", "uk ", "united kingdom", "gilt", "bailey"]):
        target = "GBP"
    elif any(k in text for k in ["boj", "jpy", "japan", "yen", "ueda"]):
        target = "JPY"
    elif any(k in text for k in ["rba", "aud", "australia", "retail sales"]):
        target = "AUD"

    # Sentiment scoring
    pos_words = ["hike", "hawkish", "rise", "rising", "gain", "gains", "beat", "beats", "positive", "strong", "growth", "resilience", "climb", "climbs", "inflation", "expansion"]
    neg_words = ["cut", "dovish", "fall", "falling", "loss", "losses", "miss", "misses", "negative", "weak", "weakness", "cooling", "decline", "softening", "contraction", "pause", "soft"]

    pos_score = sum(1 for w in pos_words if w in text)
    neg_score = sum(1 for w in neg_words if w in text)

    sentiment = 0.0
    if pos_score > neg_score:
        sentiment = min(0.1 + 0.15 * (pos_score - neg_score), 0.8)
    elif neg_score > pos_score:
        sentiment = max(-0.1 - 0.15 * (neg_score - pos_score), -0.8)

    # Impact Level detection
    impact = "Medium"
    if any(k in text for k in ["nfp", "payrolls", "cpi", "rate decision", "interest rate", "lagarde", "bailey", "waller", "ueda", "high-impact", "major", "break"]):
        impact = "High"
    elif any(k in text for k in ["retail sales", "composite pmi", "speech", "minutes", "pmi"]):
        impact = "Medium"
    else:
        impact = "Low"

    return {
        "impact": impact,
        "target": target,
        "sentiment": round(sentiment, 2),
        "summary": summary if len(summary) > 0 else f"Rule-based summary: {headline}"
    }

def analyze_article(headline: str, summary: str, default_target: str = "USD") -> dict:
    if not GEMINI_API_KEY:
        return analyze_fallback(headline, summary, default_target)

    try:
        genai.configure(api_key=GEMINI_API_KEY)
        model = genai.GenerativeModel("gemini-1.5-flash")
        
        prompt = f"""
You are an expert Forex Fundamental Analyst. Analyze the following news headline and summary.
Headline: {headline}
Summary: {summary}

Respond ONLY in JSON format with the following keys. Do not include markdown wraps (like ```json) or anything else than raw JSON:
{{
  "impact_level": "High" | "Medium" | "Low",
  "currency_affected": "EUR" | "USD" | "GBP" | "JPY" | "AUD",
  "sentiment_score": float between -1.0 (highly bearish) and 1.0 (highly bullish),
  "summary": "A one-sentence summary of the macroeconomic driver."
}}
"""
        response = model.generate_content(prompt)
        text = response.text.strip()
        
        # Clean markdown wraps if returned
        if text.startswith("```json"):
            text = text.split("```json")[1].split("```")[0].strip()
        elif text.startswith("```"):
            text = text.split("```")[1].split("```")[0].strip()
            
        data = json.loads(text)
        return {
            "impact": data.get("impact_level", "Medium"),
            "target": data.get("currency_affected", default_target),
            "sentiment": float(data.get("sentiment_score", 0.0)),
            "summary": data.get("summary", summary)
        }
    except Exception as e:
        print(f"Gemini API analysis failed: {e}. Using fallback.")
        return analyze_fallback(headline, summary, default_target)

def generate_calendar_prediction(event: str, forecast: str, previous: str, currency: str) -> str:
    if not GEMINI_API_KEY:
        fc = forecast.strip()
        pr = previous.strip()
        if fc and pr and fc != "—" and pr != "—":
            return f"Consensus forecasts {fc} vs previous {pr}. Stronger print would support {currency} carries."
        return f"Scheduled release for {currency}. Expect volatility spikes around the event hour."
        
    try:
        genai.configure(api_key=GEMINI_API_KEY)
        model = genai.GenerativeModel("gemini-1.5-flash")
        
        prompt = f"""
You are a professional macroeconomic analyst.
Write a single, concise 1-sentence prediction/assessment (max 15 words) for this upcoming forex economic calendar release:
Event: {event}
Currency: {currency}
Forecast: {forecast}
Previous: {previous}

Examples:
- "Undershoot likely to pressure USD; prior-month revision is the key swing factor."
- "Stable print expected; limited independent reaction absent a payrolls surprise."

Your sentence must be objective, professional, and max 15 words.
"""
        response = model.generate_content(prompt)
        return response.text.strip()
    except Exception as e:
        print(f"Gemini calendar prediction failed: {e}")
        return f"Scheduled release for {currency}. Expect volatility spikes around the event hour."
