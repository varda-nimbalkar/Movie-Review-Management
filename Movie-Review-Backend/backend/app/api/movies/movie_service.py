"""
Movie Business Logic Layer
Handles data processing, calculations, and business rules
"""

from typing import Optional
from app.database.repositories.movie_repository import MovieRepository
from datetime import datetime
import math


class MovieService:
    """Business logic for movies"""

    def __init__(self, repository: MovieRepository):
        self.repository = repository

    # -------------------------------------------------
    # GET ALL MOVIES (PAGINATION)
    # -------------------------------------------------
    async def get_movies_with_pagination(
        self,
        page: int,
        limit: int,
        search: Optional[str] = None,
        genre: Optional[str] = None,
        sort_by: str = "created_at",
        sort_order: int = -1
    ) -> dict:
        """
        Business logic for getting paginated movies
        """
        skip = (page - 1) * limit

        movies, total = await self.repository.get_all(
            skip=skip,
            limit=limit,
            search=search,
            genre=genre,
            sort_by=sort_by,
            sort_order=sort_order
        )

        # Convert ObjectIds to strings
        for movie in movies:
            movie["_id"] = str(movie["_id"])
            if movie.get("created_by"):
                movie["created_by"] = str(movie["created_by"])

        total_pages = math.ceil(total / limit) if total > 0 else 0

        return {
            "movies": movies,
            "pagination": {
                "current_page": page,
                "total_pages": total_pages,
                "total_movies": total,
                "limit": limit
            }
        }

    # -------------------------------------------------
    # GET MOVIE BY ID
    # -------------------------------------------------
    async def get_movie_by_id(self, movie_id: str) -> Optional[dict]:
        """
        Business logic for getting single movie
        """
        movie = await self.repository.get_by_id(movie_id)

        if not movie:
            return None

        movie["_id"] = str(movie["_id"])
        if movie.get("created_by"):
            movie["created_by"] = str(movie["created_by"])

        return movie

    # -------------------------------------------------
    # CREATE MOVIE (ADMIN)
    # -------------------------------------------------
    async def create_movie(self, movie_data: dict) -> dict:
        """
        Business logic for creating a movie
        """
        movie_data["created_at"] = datetime.utcnow()
        movie_data["updated_at"] = None

        movie = await self.repository.create(movie_data)

        movie["_id"] = str(movie["_id"])
        if movie.get("created_by"):
            movie["created_by"] = str(movie["created_by"])

        return movie

    # -------------------------------------------------
    # UPDATE MOVIE (ADMIN)
    # -------------------------------------------------
    async def update_movie(self, movie_id: str, update_data: dict) -> Optional[dict]:
        """
        Business logic for updating movie
        """
        if not update_data:
            return None

        update_data["updated_at"] = datetime.utcnow()

        updated_movie = await self.repository.update(movie_id, update_data)

        if not updated_movie:
            return None

        updated_movie["_id"] = str(updated_movie["_id"])
        if updated_movie.get("created_by"):
            updated_movie["created_by"] = str(updated_movie["created_by"])

        return updated_movie

    # -------------------------------------------------
    # DELETE MOVIE (ADMIN)
    # -------------------------------------------------
    async def delete_movie(self, movie_id: str) -> bool:
        """
        Business logic for deleting movie
        """
        return await self.repository.delete(movie_id)
