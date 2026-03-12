from datetime import datetime
from typing import List, Optional
from bson import ObjectId
from pydantic import BaseModel, Field, ConfigDict


class PyObjectId(ObjectId):
    """Custom ObjectId type for Pydantic."""

    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid ObjectId")
        return ObjectId(v)


class MovieModel(BaseModel):
    """
    Movie database model for MongoDB.
    Includes metadata, review stats, and media info.
    """

    id: Optional[PyObjectId] = Field(default_factory=PyObjectId, alias="_id")

    # Basic movie info
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=1, max_length=2000)
    genre: List[str] = Field(default_factory=list)
    director: Optional[str] = None
    release_year: Optional[int] = Field(None, ge=1900, le=2026)
    duration_minutes: Optional[int] = Field(None, ge=1, le=500)
    language: Optional[str] = None

    # Media files
    poster_image: Optional[str] = None  # File path or URL
    trailer_url: Optional[str] = None

    # Metadata
    created_by: Optional[PyObjectId] = None

    # Review stats
    average_rating: float = Field(default=0.0, ge=0, le=5)
    total_reviews: int = Field(default=0, ge=0)

    # Timestamps
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
        json_encoders={ObjectId: str},
    )

    @staticmethod
    def create_movie_dict(movie_data: dict, admin_id: PyObjectId):
        """
        Helper method to convert input data + admin_id into
        a dictionary ready for MongoDB insertion.
        """
        return {
            "title": movie_data.get("title"),
            "description": movie_data.get("description"),
            "genre": movie_data.get("genre", []),
            "director": movie_data.get("director"),
            "release_year": movie_data.get("release_year"),
            "duration_minutes": movie_data.get("duration_minutes"),
            "language": movie_data.get("language"),
            "poster_image": movie_data.get("poster_image"),
            "trailer_url": movie_data.get("trailer_url"),
            "created_by": admin_id,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow(),
            "average_rating": 0.0,
            "total_reviews": 0
        }
