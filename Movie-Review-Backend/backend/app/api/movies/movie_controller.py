"""
Movie Controller - Handles HTTP Request/Response
Thin layer that delegates to service
"""
from fastapi import APIRouter, HTTPException
from typing import Optional
from app.database.connection import Database
from app.database.repositories.movie_repository import MovieRepository
from app.api.movies.movie_service import MovieService
from app.schemas.movie_schema import MoviesListResponse, MovieResponse
from app.config.settings import settings
router = APIRouter()

class MovieController:
    """Handles movie HTTP requests and responses"""

    @staticmethod
    async def get_all_movies(
        page: int = 1,
        limit: int = 10,
        search: Optional[str] = None,
        genre: Optional[str] = None,
        sort_by: str = "title",
        sort_order: int = 1,
    ) -> MoviesListResponse:
        """Handle GET /api/movies request"""
        try:
            # Get database connection
            db = Database.client[settings.DATABASE_NAME]

            # Create repository and service
            repository = MovieRepository(db)
            service = MovieService(repository)

            # Call service method
            result = await service.get_movies_with_pagination(
                page, limit, search, genre, sort_by, sort_order
            )

            # ✅ Ensure genre is always a list
            for movie in result["movies"]:
                if "genre" in movie and isinstance(movie["genre"], str):
                    movie["genre"] = [g.strip() for g in movie["genre"].split(",")]

            return {
                "success": True,
                "data": result["movies"],
                "pagination": result["pagination"]
            }
        except Exception as e:
            raise HTTPException(
                status_code=500,
                detail=f"Error fetching movies: {str(e)}"
            ) from e

    @staticmethod
    async def get_movie_detail(movie_id: str) -> MovieResponse:
        """Handle GET /api/movies/{id} request"""
        try:
            db = Database.client[settings.DATABASE_NAME]
            repository = MovieRepository(db)
            service = MovieService(repository)

            movie = await service.get_movie_by_id(movie_id)

            if not movie:
                raise HTTPException(status_code=404, detail="Movie not found")

            # Ensure genre is always a list
            if "genre" in movie and isinstance(movie["genre"], str):
                movie["genre"] = [g.strip() for g in movie["genre"].split(",")]

            return {
                "success": True,
                "data": movie
            }
        except HTTPException:
            raise
        except Exception as e:
            raise HTTPException(
                status_code=500,
                detail=f"Error fetching movie: {str(e)}"
            ) from e

    @staticmethod
    async def create_movie(movie_data: dict) -> MovieResponse:
        """Handle POST /api/movies request"""
        try:
            db = Database.client[settings.DATABASE_NAME]
            repository = MovieRepository(db)
            service = MovieService(repository)

            movie = await service.create_movie(movie_data)

            # ✅ Ensure genre is always a list
            if "genre" in movie and isinstance(movie["genre"], str):
                movie["genre"] = [g.strip() for g in movie["genre"].split(",")]

            return {
                "success": True,
                "data": movie
            }
        except Exception as e:
            raise HTTPException(
                status_code=500,
                detail=f"Error creating movie: {str(e)}"
            ) from e

    @staticmethod
    async def update_movie(movie_id: str, update_data: dict) -> MovieResponse:
        """Handle PUT /api/movies/{id} request"""
        try:
            db = Database.client[settings.DATABASE_NAME]
            repository = MovieRepository(db)
            service = MovieService(repository)

            updated_movie = await service.update_movie(movie_id, update_data)

            if not updated_movie:
                raise HTTPException(status_code=404, detail="Movie not found")

            # ✅ Ensure genre is always a list
            if "genre" in updated_movie and isinstance(updated_movie["genre"], str):
                updated_movie["genre"] = [g.strip() for g in updated_movie["genre"].split(",")]

            return {
                "success": True,
                "data": updated_movie
            }
        except HTTPException:
            raise
        except Exception as e:
            raise HTTPException(
                status_code=500,
                detail=f"Error updating movie: {str(e)}"
            ) from e

    @staticmethod
    async def delete_movie(movie_id: str) -> dict:
        """Handle DELETE /api/movies/{id} request"""
        try:
            db = Database.client[settings.DATABASE_NAME]
            repository = MovieRepository(db)
            service = MovieService(repository)

            deleted = await service.delete_movie(movie_id)

            if not deleted:
                raise HTTPException(status_code=404, detail="Movie not found")

            return {
                "success": True,
                "message": "Movie deleted successfully"
            }
        except HTTPException:
            raise
        except Exception as e:
            raise HTTPException(
                status_code=500,
                detail=f"Error deleting movie: {str(e)}"
            ) from e
