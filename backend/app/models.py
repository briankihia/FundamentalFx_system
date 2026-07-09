from sqlalchemy import Column, Integer, String, Float, Boolean
from .database import Base

class WatchlistPair(Base):
    __tablename__ = "watchlist_pairs"

    pair = Column(String, primary_key=True, index=True)
    base = Column(String, nullable=False)
    quote = Column(String, nullable=False)
    price = Column(String, nullable=False)
    change = Column(String, nullable=False)
    up = Column(Boolean, nullable=False)
    sentiment = Column(Float, nullable=False)
    bias = Column(String, nullable=False)
    tone = Column(String, nullable=False)
    volume = Column(String, nullable=False)
    driver = Column(String, nullable=False)

class CalendarEvent(Base):
    __tablename__ = "calendar_events"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    time = Column(String, nullable=False)
    tz = Column(String, nullable=False)
    currency = Column(String, nullable=False)
    event = Column(String, nullable=False)
    forecast = Column(String, nullable=False)
    previous = Column(String, nullable=False)
    impact = Column(String, nullable=False)
    prediction = Column(String, nullable=False)

class NewsItem(Base):
    __tablename__ = "news_items"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    time = Column(String, nullable=False)
    tz = Column(String, nullable=False)
    source = Column(String, nullable=False)
    headline = Column(String, nullable=False)
    summary = Column(String, nullable=False)
    impact = Column(String, nullable=False)
    target = Column(String, nullable=False)
    sentiment = Column(Float, nullable=False)

class CentralBank(Base):
    __tablename__ = "central_banks"

    name = Column(String, primary_key=True, index=True)
    bias = Column(String, nullable=False)
    tone = Column(String, nullable=False)
    rate = Column(String, nullable=False, default="—")

class BondYield(Base):
    __tablename__ = "bond_yields"

    country = Column(String, primary_key=True, index=True)
    symbol = Column(String, nullable=False)
    name = Column(String, nullable=False)
    yield_value = Column(String, nullable=False)
