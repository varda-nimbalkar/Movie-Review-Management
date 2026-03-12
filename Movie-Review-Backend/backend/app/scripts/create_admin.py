import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from app.config.settings import settings
from app.utils.password_utils import hash_password
from datetime import datetime


async def create_admin():
    # Connect to MongoDB
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    db = client.movie_review

    # Check if admin already exists
    existing_admin = await db.users.find_one({"email": "admin@movie.com"})
    if existing_admin:
        print("❌ Admin already exists")
        return

    admin_user = {
        "username": "admin",
        "email": "admin@movie.com",
        "password": hash_password("Admin@123"),
        "is_admin": True,
        "is_active": True,
        "created_at": datetime.utcnow()
    }

    await db.users.insert_one(admin_user)

    print("✅ Admin created successfully")
    print("📧 Email: admin@movie.com")
    print("🔑 Password: Admin@123")


if __name__ == "__main__":
    asyncio.run(create_admin())
