"""
Review Database Model

Defines the structure of a review document in MongoDB.
Each review belongs to one movie and one user.
"""

from datetime import datetime
from typing import Optional

from beanie import Document
from pydantic import Field, ConfigDict
from bson import ObjectId
from pymongo import IndexModel, ASCENDING, DESCENDING


class Review(Document):
    """
    Review Document - Beanie ODM Model

    Fields:
    - movie_id: ObjectId of the movie being reviewed
    - user_id: ObjectId of the user who wrote the review
    - rating: Integer rating 1-5
    - comment: Optional text review
    - created_at: When the review was created
    - updated_at: When the review was last updated
    """

    movie_id: ObjectId = Field(...)
    user_id: ObjectId = Field(...)
    rating: int = Field(..., ge=1, le=5)
    comment: Optional[str] = Field(None, max_length=2000)

    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: Optional[datetime] = None

    # Pydantic v2 configuration: allow bson.ObjectId
    model_config = ConfigDict(arbitrary_types_allowed=True)

    class Settings:
        """
        Beanie settings for the Review collection.
        """

        name = "reviews"
        indexes = [
            # Reviews per movie (for list-by-movie)
            IndexModel(
                [("movie_id", ASCENDING), ("created_at", DESCENDING)],
                name="movie_reviews_idx",
            ),
            # Reviews per user (for My Reviews page)
            IndexModel(
                [("user_id", ASCENDING), ("created_at", DESCENDING)],
                name="user_reviews_idx",
            ),
        ]
