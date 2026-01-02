import os

class MadintConfig:
    """Configuration for Madinti application"""
    
    GOOGLE_API_KEY = os.environ.get("GOOGLE_API_KEY")
    MISTRAL_API_KEY = os.environ.get("MISTRAL_API_KEY")
    SESSION_SECRET = os.environ.get("SESSION_SECRET")
    DATABASE_PATH = "madinti.db"
    
    # Production settings - DEBUG disabled for security
    DEBUG = os.environ.get("FLASK_DEBUG", "false").lower() == "true"
    HOST = "0.0.0.0"
    PORT = 5000
    
    # Rate limiting settings
    RATE_LIMIT_PER_MINUTE = 60
    CHAT_RATE_LIMIT_PER_MINUTE = 20
    
    @classmethod
    def validate(cls):
        """Validate required configuration."""
        if not cls.SESSION_SECRET:
            raise ValueError("SESSION_SECRET environment variable is required")
        return True

config = MadintConfig()
