"""
Database Configuration - Hybrid Approach
-----------------------------------------
This file handles MongoDB connection using both:
- Beanie ODM for Person 1 (Authentication with User model)
- Motor async for Person 3 (Movies with direct queries)


What is Beanie?
- Modern async ODM (Object-Document Mapper) for MongoDB
- Built on Motor (async driver) and Pydantic
- Provides ORM-like interface: user.save(), User.find_one()


Why Hybrid?
- Person 1 uses Beanie for type-safe user operations
- Person 3 uses Motor for flexible movie queries
- Both share the same MongoDB client connection


How it works:
1. Create Motor client (async MongoDB connection)
2. Initialize Beanie with User document model
3. Expose both Beanie (Database.client) and Motor (get_database) interfaces
"""


from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from beanie import init_beanie
from app.config.settings import settings
from typing import Optional



# Global Motor client for direct async operations (Person 3 - Movies module)
mongo_client: Optional[AsyncIOMotorClient] = None



class Database:
    """
    Database Connection Manager with Beanie ODM
    
    Manages MongoDB connection lifecycle and Beanie initialization.
    Supports both Beanie ODM (auth) and Motor async (movies).
    """
    
    client: Optional[AsyncIOMotorClient] = None
    
    @classmethod
    async def connect_db(cls):
        """
        Connect to MongoDB and Initialize Beanie ODM
        
        Steps:
        1. Create AsyncIOMotorClient (Motor driver)
        2. Get database instance
        3. Initialize Beanie with all Document models
        4. Beanie creates indexes and validates schema
        
        Note: This is now async because Beanie initialization is async
        """
        print("🔌 Connecting to MongoDB...")
        cls.client = AsyncIOMotorClient(settings.MONGODB_URL)
        
        # Get database instance
        database = cls.client[settings.DATABASE_NAME]
        
        # Import all Beanie Document models
        from app.database.models.user_model import User
        from app.database.models.review_model import Review
        # Movie uses Motor directly (Person 3), not Beanie ODM
        
        # Initialize Beanie with all document models
        print("📦 Initializing Beanie ODM...")
        await init_beanie(
            database=database,
            document_models=[
                User,    # Person 1 - Authentication (Beanie)
                Review,  # Person 4 - Reviews (Beanie) - YOU!
                # Movie model uses Motor async directly, not Beanie
            ]
        )
        
        print("✅ MongoDB connection established!")
        print("✅ Beanie ODM initialized!")
    
    @classmethod
    async def close_db(cls):
        """
        Close MongoDB connection
        
        Called when the FastAPI application shuts down.
        """
        if cls.client is not None:
            print("🔌 Closing MongoDB connection...")
            cls.client.close()
            print("✅ MongoDB connection closed!")



# ============================================================================
# LEGACY SUPPORT FOR PERSON 3 (MOVIES MODULE)
# Motor async direct access without Beanie
# ============================================================================


# Create a shared instance
db = Database()



async def get_database() -> AsyncIOMotorDatabase:
    """
    Dependency to get database instance for Motor async queries
    
    Used by Person 3 (Movies module) for direct MongoDB operations
    without going through Beanie ODM.
    
    Returns:
        AsyncIOMotorDatabase: Direct database access
    """
    return db.client[settings.DATABASE_NAME]



async def connect_to_mongo():
    """
    Connect to MongoDB - Motor async approach (legacy)
    
    Used by Person 3 (Movies module) if Beanie is not initialized.
    Falls back to simple Motor connection.
    """
    try:
        db.client = AsyncIOMotorClient(settings.MONGODB_URL)
        await db.client.admin.command('ping')
        print(f"✅ Connected to MongoDB: {settings.DATABASE_NAME}")
    except Exception as e:
        print(f"❌ Error connecting to MongoDB: {e}")
        raise



async def close_mongo_connection():
    """
    Close MongoDB connection (legacy)
    
    Used by Person 3 (Movies module) for cleanup.
    """
    if db.client:
        db.client.close()
        print("🔌 MongoDB connection closed")
