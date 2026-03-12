from bson import ObjectId
from typing import Optional
import re

class MovieRepository:
    def __init__(self, db):
        self.collection = db.movies

    async def get_all(
        self,
        skip: int,
        limit: int,
        search: Optional[str],
        genre: Optional[str],
        sort_by: str,
        sort_order: int
    ):
        query = {}

        if search:
            query["title"] = {"$regex": search, "$options": "i"}

        if genre:
            query["genre"] = {"$in": [genre]}

        total = await self.collection.count_documents(query)

        cursor = (
            self.collection
            .find(query)
            .sort(sort_by, sort_order)
            .skip(skip)
            .limit(limit)
        )

        movies = await cursor.to_list(length=limit)
        return movies, total

    async def get_by_id(self, movie_id: str):
        return await self.collection.find_one({"_id": ObjectId(movie_id)})

    async def create(self, movie_data: dict):
        result = await self.collection.insert_one(movie_data)
        return await self.get_by_id(str(result.inserted_id))

    async def update(self, movie_id: str, update_data: dict):
        update_data["updated_at"] = update_data.get("updated_at")
        await self.collection.update_one(
            {"_id": ObjectId(movie_id)},
            {"$set": update_data}
        )
        return await self.get_by_id(movie_id)

    async def delete(self, movie_id: str):
        result = await self.collection.delete_one({"_id": ObjectId(movie_id)})
        return result.deleted_count > 0
