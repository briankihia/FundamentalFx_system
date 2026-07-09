import os
from dotenv import load_dotenv

# Load dotenv variables
load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./forex_engine.db")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
