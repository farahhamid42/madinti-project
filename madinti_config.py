import os

class MadintConfig:
    """Configuration for Madinti application"""
    
    GOOGLE_API_KEY = os.environ.get("GGOOGLE_API_KEY")
    SESSION_SECRET = os.environ.get("SESSION_SECRET", "madinti-secret-key")
    DATABASE_PATH = "madinti.db"
    DEBUG = True
    HOST = "0.0.0.0"
    PORT = 5000

config = MadintConfig()
