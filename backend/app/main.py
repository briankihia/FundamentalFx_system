from fastapi import FastAPI, Depends, Query, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
from .database import engine, Base, get_db
from .schemas import WatchlistPairResponse, CalendarEventResponse, NewsItemResponse, CentralBankResponse, ChatMessageRequest, ChatMessageResponse
from . import crud
from .services.ingestion import ingest_all_feeds

# Initialize database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="FundamentalFX System API", version="1.0.0")

# Configure CORS so the React frontend can talk to us
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict this to specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "FundamentalFX Engine API is online"}

@app.get("/api/watchlist", response_model=List[WatchlistPairResponse])
def get_watchlist(db: Session = Depends(get_db)):
    return crud.get_watchlist_pairs(db)

@app.get("/api/calendar", response_model=List[CalendarEventResponse])
def get_calendar(db: Session = Depends(get_db)):
    return crud.get_calendar_events(db)

@app.get("/api/news", response_model=List[NewsItemResponse])
def get_news(
    target: str = Query("ALL", description="Target currency code filter"),
    limit: int = Query(20, description="Max news items to return"),
    db: Session = Depends(get_db)
):
    return crud.get_news_items(db, limit=limit, target=target)

@app.get("/api/central-banks", response_model=List[CentralBankResponse])
def get_central_banks(db: Session = Depends(get_db)):
    return crud.get_central_banks(db)

@app.post("/api/chat", response_model=ChatMessageResponse)
def chat(request: ChatMessageRequest, db: Session = Depends(get_db)):
    response_text = crud.get_chat_response(db, request.text)
    return ChatMessageResponse(role="agent", text=response_text)

@app.post("/api/ingest")
def trigger_ingestion(background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    # We run ingestion in the background so it doesn't block the API call
    background_tasks.add_task(ingest_all_feeds, db)
    return {"status": "Ingestion triggered in background"}
