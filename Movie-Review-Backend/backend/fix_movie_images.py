"""
Migration script to fix movie image field names
Run this to update existing movies from 'image_url' to 'poster_image'
"""
import asyncio
from app.config.settings import settings
from motor.motor_asyncio import AsyncIOMotorClient


async def fix_movie_images():
    """Update all movies to use 'poster_image' instead of 'image_url'"""
    
    # Connect to MongoDB
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    db = client[settings.DATABASE_NAME]
    movies_collection = db["movies"]
    
    # Find movies with 'image_url' field
    movies_with_old_field = await movies_collection.find(
        {"image_url": {"$exists": True}}
    ).to_list(length=None)
    
    print(f"Found {len(movies_with_old_field)} movies with 'image_url' field")
    
    if not movies_with_old_field:
        print("No movies need migration!")
        return
    
    # Update each movie
    updated_count = 0
    for movie in movies_with_old_field:
        result = await movies_collection.update_one(
            {"_id": movie["_id"]},
            {
                "$set": {"poster_image": movie["image_url"]},
                "$unset": {"image_url": ""}
            }
        )
        if result.modified_count > 0:
            updated_count += 1
            print(f"✓ Updated movie: {movie.get('title', 'Unknown')}")
    
    print(f"\n✅ Successfully migrated {updated_count} movies!")
    
    # Close connection
    client.close()


if __name__ == "__main__":
    asyncio.run(fix_movie_images())
