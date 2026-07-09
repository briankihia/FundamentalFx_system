from pydantic import BaseModel
from typing import List, Optional

class WatchlistPairBase(BaseModel):
    pair: str
    base: str
    quote: str
    price: str
    change: str
    up: bool
    sentiment: float
    bias: str
    tone: str
    volume: str
    driver: str

class WatchlistPairResponse(WatchlistPairBase):
    class Config:
        from_attributes = True

class CalendarEventBase(BaseModel):
    time: str
    tz: str
    currency: str
    event: str
    forecast: str
    previous: str
    impact: str
    prediction: str

class CalendarEventResponse(CalendarEventBase):
    id: int
    class Config:
        from_attributes = True

class NewsItemBase(BaseModel):
    time: str
    tz: str
    source: str
    headline: str
    summary: str
    impact: str
    target: str
    sentiment: float

class NewsItemResponse(NewsItemBase):
    id: int
    class Config:
        from_attributes = True

class CentralBankBase(BaseModel):
    name: str
    bias: str
    tone: str
    rate: str

class CentralBankResponse(CentralBankBase):
    class Config:
        from_attributes = True

class BondYieldBase(BaseModel):
    country: str
    symbol: str
    name: str
    yield_value: str

class BondYieldResponse(BondYieldBase):
    class Config:
        from_attributes = True

class ChatMessageRequest(BaseModel):
    role: str
    text: str

class ChatMessageResponse(BaseModel):
    role: str
    text: str
