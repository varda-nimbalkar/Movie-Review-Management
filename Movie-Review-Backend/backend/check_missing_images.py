"""
Helper script to identify missing movie images
"""
import asyncio
import os
from pathlib import Path
from app.config.settings import settings
from motor.motor_asyncio import AsyncIOMotorClient


async def check_missing_images():
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    db = client[settings.DATABASE_NAME]
    
    movies = await db.movies.find({}, {"title": 1, "poster_image": 1}).to_list(None)
    
    static_dir = Path(__file__).parent / "static" / "movies"
    
    print("\n📋 IMAGE STATUS REPORT")
    print("=" * 100)
    
    missing_images = []
    found_images = []
    no_extension_issues = []
    
    for movie in movies:
        title = movie.get("title", "Unknown")
        poster_path = movie.get("poster_image", "")
        
        if not poster_path:
            print(f"⚠️  {title:<40} NO IMAGE PATH IN DATABASE")
            continue
        
        # Extract filename from path like "/static/movies/filename.jpg"
        filename = poster_path.replace("/static/movies/", "")
        full_path = static_dir / filename
        
        # Check if file has extension
        if not filename.endswith(('.jpg', '.jpeg', '.png', '.webp')):
            no_extension_issues.append((title, filename))
            print(f"❌ {title:<40} MISSING FILE EXTENSION: {filename}")
        elif full_path.exists():
            found_images.append(title)
            print(f"✅ {title:<40} {filename}")
        else:
            missing_images.append((title, filename))
            print(f"❌ {title:<40} FILE NOT FOUND: {filename}")
    
    print("\n" + "=" * 100)
    print(f"\n📊 SUMMARY:")
    print(f"   ✅ Found: {len(found_images)}")
    print(f"   ❌ Missing: {len(missing_images)}")
    print(f"   ⚠️  Extension issues: {len(no_extension_issues)}")
    
    if missing_images:
        print(f"\n📝 MISSING FILES (your collaborator needs to push these):")
        for title, filename in missing_images:
            print(f"   - {filename}")
    
    if no_extension_issues:
        print(f"\n⚠️  FILES WITH EXTENSION ISSUES:")
        for title, filename in no_extension_issues:
            print(f"   - {title}: {filename}")
    
    client.close()


if __name__ == "__main__":
    asyncio.run(check_missing_images())
