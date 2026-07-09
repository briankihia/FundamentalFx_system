from app.database import SessionLocal
from app.services.ingestion import ingest_all_feeds

def run():
    print("Starting live ingestion of Economic Calendar and News RSS feeds...")
    db = SessionLocal()
    try:
        new_articles = ingest_all_feeds(db)
        print(f"Ingestion complete! Ingested news articles and updated today's calendar.")
    finally:
        db.close()

if __name__ == "__main__":
    run()
