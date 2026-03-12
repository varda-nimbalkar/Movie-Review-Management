"""
Application Settings
-------------------
This file manages all configuration settings for the application.
 
Why use environment variables?
- Security: Keep secrets out of code (passwords, API keys)
- Flexibility: Different settings for dev/staging/production
- Best Practice: Never hardcode sensitive information
 
How it works:
1. Settings are loaded from .env file
2. pydantic-settings validates and type-checks them
3. We access settings via the 'settings' object throughout the app
"""
 
from pydantic_settings import BaseSettings
 
 
class Settings(BaseSettings):
    """
    Application Settings
   
    These settings are loaded from environment variables or .env file
   
    Settings Explained:
   
    1. PROJECT_NAME: Your application name (for API docs)
   
    2. VERSION: API version (useful for versioning)
   
    3. MONGODB_URL: Connection string to MongoDB
       - Format: mongodb+srv://username:password@cluster.mongodb.net/
       - Never hardcode this! Always use environment variables
   
    4. DATABASE_NAME: The database to use in MongoDB cluster
       - MongoDB can have multiple databases
       - We'll use one specifically for this project
   
    5. JWT_SECRET_KEY: Secret key for signing JWT tokens
       - CRITICAL: Must be random and kept secret
       - If exposed, attackers can forge tokens
       - Generate with: openssl rand -hex 32
   
    6. JWT_ALGORITHM: Algorithm for JWT encoding
       - HS256 is industry standard for symmetric encryption
   
    7. ACCESS_TOKEN_EXPIRE_MINUTES: How long tokens are valid
       - 30 minutes = good balance of security & UX
       - Shorter = more secure but users login more often
       - Longer = convenient but less secure
   
    8. CORS_ORIGINS: Which frontend URLs can access the API
       - Security feature to prevent unauthorized websites
       - localhost:5173 = typical Vite/React dev server
       - localhost:3000 = typical React dev server
    """
   
    # Application Settings
    PROJECT_NAME: str = "Movie Review API"
    VERSION: str = "1.0.0"
   
    # Database Settings
    MONGODB_URL: str  # Must be set in .env file
    DATABASE_NAME: str = "movie_review_db"
   
    # JWT Settings
    JWT_SECRET_KEY: str  # Must be set in .env file
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int  # Must be set in .env file
    REFRESH_TOKEN_EXPIRE_DAYS: int  # Must be set in .env file
    REFRESH_TOKEN_EXPIRE_MINUTES: int  # Must be set in .env file (0 = use days, >0 = use minutes for testing)
    RESET_PASSWORD_TOKEN_EXPIRE_MINUTES: int = 30  # Password reset link valid for 30 minutes
   
    # Email Settings (Gmail SMTP)
    SMTP_HOST: str = "smtp.gmail.com"
    SMTP_PORT: int = 587
    SMTP_USER: str  # Gmail address - Must be set in .env file
    SMTP_PASSWORD: str  # Gmail App Password - Must be set in .env file
    EMAILS_FROM_EMAIL: str  # Sender email - Must be set in .env file
    EMAILS_FROM_NAME: str = "Movie Review API"
    FRONTEND_URL: str  # Frontend URL for reset password link - Must be set in .env file
   
    # CORS Settings (Cross-Origin Resource Sharing)
    CORS_ORIGINS: list = [
        "http://localhost:3000",  # React dev server
        "http://localhost:3001",  # React dev server (alternative port)
        "http://localhost:5173",  # Vite dev server
        "http://localhost:5174",  # Alternative Vite port
    ]
   
    # Security Headers
    ENABLE_SECURITY_HEADERS: bool = True
   
    # Content Security Policy (CSP)
    # Prevents XSS attacks by controlling which resources can be loaded
    # Note: Relaxed for development to allow Swagger UI
    CSP_POLICY: str = (
        "default-src 'self'; "
        "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net; "
        "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; "
        "img-src 'self' data: https:; "
        "font-src 'self' data: https://cdn.jsdelivr.net; "
        "connect-src 'self' http://localhost:* https://*; "
        "frame-ancestors 'none'; "
    )
   
    # Rate Limiting (requests per minute per IP)
    RATE_LIMIT_PER_MINUTE: int = 4000  # High limit for development
   
    # Environment
    ENVIRONMENT: str = "development"  # development, staging, production
   
    class Config:
        """
        Pydantic Config
       
        - env_file: Look for .env file in project root
        - case_sensitive: Environment variables are case-sensitive
        """
        import os
        from pathlib import Path
        
        # Get the root directory (3 levels up from this file)
        # settings.py is in backend/app/config/
        BASE_DIR = Path(__file__).resolve().parent.parent.parent.parent
        env_file = os.path.join(BASE_DIR, ".env")
        case_sensitive = True
 
 
# Create a single instance to use throughout the app
# This is called the Singleton pattern - only one Settings object exists
settings = Settings()