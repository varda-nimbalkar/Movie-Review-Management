"""
MongoDB Database Connection
TODO: Person 1 should complete this during auth setup
"""
from motor.motor_asyncio import AsyncIOMotorClient
from app.config.settings import settings

# Database client (will be initialized on startup)
client = None
database = None


async def connect_to_mongo():
    """Connect to MongoDB"""
    global client, database
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    database = client[settings.DATABASE_NAME]
    print(f"Connected to MongoDB: {settings.DATABASE_NAME}")


async def close_mongo_connection():
    """Close MongoDB connection"""
    global client
    if client:
        client.close()
        print("Closed MongoDB connection")


def get_database():
    """Get database instance"""
    return database
