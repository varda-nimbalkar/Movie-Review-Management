"""
Review Repository
Provides database operations for reviews:
- Create review
- Get reviews by movie
- Get review by ID
- Update review
- Delete review
"""

from typing import List, Optional
from bson import ObjectId
from datetime import datetime
from app.database.models.review_model import Review


class ReviewRepository:
    """Repository layer for Review model."""

    async def create_review(
        self,
        movie_id: str,
        user_id: str,
        rating: int,
        comment: Optional[str] = None,
    ) -> Review:
        """Create a new review"""
        review = Review(
            movie_id=ObjectId(movie_id),
            user_id=ObjectId(user_id),
            rating=rating,
            comment=comment,
        )
        await review.insert()
        return review

    async def get_reviews_by_movie(self, movie_id: str) -> List[Review]:
        """Get all reviews for a specific movie, sorted by newest first"""
        reviews_cursor = Review.find(Review.movie_id == ObjectId(movie_id)).sort("-created_at")
        return await reviews_cursor.to_list()

    async def get_review_by_id(self, review_id: str) -> Optional[Review]:
        """Get a single review by its ID"""
        try:
            review = await Review.get(ObjectId(review_id))
            return review
        except Exception:
            return None

    async def update_review(
        self,
        review_id: str,
        rating: Optional[int] = None,
        comment: Optional[str] = None,
    ) -> Optional[Review]:
        """Update an existing review"""
        review = await self.get_review_by_id(review_id)
        if not review:
            return None

        # Update fields if provided
        if rating is not None:
            review.rating = rating
        if comment is not None:
            review.comment = comment

        review.updated_at = datetime.utcnow()
        await review.save()
        return review

    async def delete_review(self, review_id: str) -> bool:
        """Delete a review by ID. Returns True if deleted, False if not found"""
        review = await self.get_review_by_id(review_id)
        if not review:
            return False

        await review.delete()
        return True

    async def get_reviews_by_user(self, user_id: str) -> List[Review]:
        """Get all reviews by a specific user (for future use)"""
        reviews_cursor = Review.find(Review.user_id == ObjectId(user_id)).sort("-created_at")
        return await reviews_cursor.to_list()

    async def get_user_review_for_movie(self, user_id: str, movie_id: str):
        """Check if user already reviewed a movie"""
        try:
            review = await Review.find_one(
                Review.user_id == ObjectId(user_id),
                Review.movie_id == ObjectId(movie_id)
            )
            return review
        except Exception as e:
            print(f"Error checking existing review: {str(e)}")
            return None
