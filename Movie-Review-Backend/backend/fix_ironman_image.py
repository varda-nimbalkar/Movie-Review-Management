"""
Fix Iron Man image path in database
"""
import asyncio
from app.config.settings import settings
from motor.motor_asyncio import AsyncIOMotorClient


async def fix_ironman_image():
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    db = client[settings.DATABASE_NAME]
    
    result = await db.movies.update_one(
        {"title": "Iron Man (2008)"},
        {"$set": {"poster_image": "/static/movies/b49d17eb-2d45-4f1a-ac84-4e7fbc53c8f5_Ironman 2008.jpg"}}
    )
    
    if result.modified_count > 0:
        print("✅ Updated Iron Man (2008) poster_image path to include .jpg extension")
    else:
        print("⚠️  No changes made - movie may not exist or already has correct path")
    
    client.close()


if __name__ == "__main__":
    asyncio.run(fix_ironman_image())
