"""
Review Schemas

These define how review data looks in API requests and responses.
"""

from datetime import datetime
from typing import Optional, List

from pydantic import BaseModel, Field


class ReviewCreate(BaseModel):
    """
    Schema for creating a new review.
    Movie is identified by its ID in the URL or body depending on design.
    """

    movie_id: str = Field(..., description="ID of the movie being reviewed")
    rating: int = Field(..., ge=1, le=5, description="Rating between 1 and 5")
    comment: Optional[str] = Field(None, max_length=2000)

    class Config:
        json_schema_extra = {
            "example": {
                "movie_id": "507f1f77bcf86cd799439011",
                "rating": 5,
                "comment": "Amazing movie, must watch!",
            }
        }


class Review(BaseModel):
    """
    Review data returned in responses.
    """

    id: str = Field(alias="_id")
    movie_id: str
    user_id: str
    rating: int
    comment: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "_id": "65b8f0e2c2d4b0a9f8c12345",
                "movie_id": "507f1f77bcf86cd799439011",
                "user_id": "507f191e810c19729de860ea",
                "rating": 4,
                "comment": "Nice performances and pacing.",
                "created_at": "2026-01-30T10:00:00Z",
                "updated_at": None,
            }
        }


class ReviewsListResponse(BaseModel):
    """
    Response format for GET reviews by movie.
    """

    success: bool
    data: List[Review]


class ReviewResponse(BaseModel):
    """
    Response format for single review create.
    """

    success: bool
    data: Review
