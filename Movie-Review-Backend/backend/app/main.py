from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager
from pathlib import Path
from app.config.settings import settings
from app.database.connection import Database
from app.api.auth.auth_router import router as auth_router
from app.api.movies.movie_router import router as movie_router
from app.api.reviews.review_router import router as review_router
from app.middleware.jwt_middleware import JWTAuthMiddleware

# Lifespan context
@asynccontextmanager
async def lifespan(_app: FastAPI):
    await Database.connect_db()
    yield
    await Database.close_db()

# App instance
app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json"
)
BASE_DIR = Path(__file__).resolve().parent.parent

# Serve static files
app.mount(
    "/static",
    StaticFiles(directory=BASE_DIR / "static"),
    name="static",
)
# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# JWT Authentication middleware
app.add_middleware(JWTAuthMiddleware)

# Include routers **without /api prefix** — this is how it worked before
app.include_router(auth_router, prefix="/api/auth", tags=["Authentication"])
app.include_router(movie_router, prefix="/api/movies", tags=["Movies"])
app.include_router(review_router, prefix="/api/reviews", tags=["Reviews"])

# Root
@app.get("/", tags=["Root"])
async def root():
    return {
        "message": f"Welcome to {settings.PROJECT_NAME}",
        "version": settings.VERSION,
        "docs": "/docs",
        "redoc": "/redoc"
    }
