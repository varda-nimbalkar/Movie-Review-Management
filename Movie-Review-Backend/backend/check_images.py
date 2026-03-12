"""
Quick script to check movie image paths in database
"""
import asyncio
from app.config.settings import settings
from motor.motor_asyncio import AsyncIOMotorClient


async def check_images():
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    db = client[settings.DATABASE_NAME]
    
    movies = await db.movies.find({}, {"title": 1, "poster_image": 1}).to_list(None)
    
    print(f"\n{'Title':<40} {'Poster Image Path'}")
    print("=" * 100)
    
    for movie in movies:
        title = movie.get("title", "No title")[:40]
        poster = movie.get("poster_image", "No image")
        print(f"{title:<40} {poster}")
    
    client.close()


if __name__ == "__main__":
    asyncio.run(check_images())
