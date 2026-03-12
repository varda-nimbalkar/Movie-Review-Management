"""
Review Service - Business Logic Layer
Contains business rules, data transformation, orchestration
"""
from fastapi import HTTPException, status
from bson import ObjectId
from app.database.repositories.review_repository import ReviewRepository


class ReviewService:
    """
    Service handles:
    - Business logic
    - Data transformation
    - Calling repository
    - Complex operations involving multiple repositories
    """
    
    def __init__(self):
        self.repository = ReviewRepository()
    
    def _review_to_dict(self, review) -> dict:
        """Convert Review document to dictionary"""
        return {
            "_id": str(review.id),
            "movie_id": str(review.movie_id),
            "user_id": str(review.user_id),
            "rating": review.rating,
            "comment": review.comment,
            "created_at": review.created_at,
            "updated_at": review.updated_at,
        }
    
    async def get_movie_reviews(self, movie_id: str):
        """
        Get all reviews for a specific movie
        Business logic: Returns all reviews, sorted by most recent
        """
        reviews = await self.repository.get_reviews_by_movie(movie_id)
        
        # Transform to dictionary format
        reviews_data = [self._review_to_dict(review) for review in reviews]
        
        return reviews_data
    
    async def create_review(self, movie_id: str, user_id: str, rating: int, comment: str):
        """
        Create a new review
        Business logic: Check for duplicate reviews, validate rating
        """
        # Business rule: Check if user already reviewed this movie
        existing_review = await self.repository.get_user_review_for_movie(user_id, movie_id)
        if existing_review:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="You have already reviewed this movie. Please update your existing review instead."
            )
        
        # Business rule: Validate rating range
        if rating < 1 or rating > 5:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Rating must be between 1 and 5"
            )
        
        # Create review via repository
        review = await self.repository.create_review(
            movie_id=movie_id,
            user_id=user_id,
            rating=rating,
            comment=comment
        )
        
        # Transform and return
        return self._review_to_dict(review)
    
    async def update_review(self, review_id: str, user_id: str, rating: int, comment: str):
        """
        Update a review
        Business logic: Check ownership, validate data
        """
        # Get existing review
        review = await self.repository.get_review_by_id(review_id)
        
        if not review:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Review not found"
            )
        
        # Business rule: Check ownership
        if str(review.user_id) != user_id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You can only update your own reviews"
            )
        
        # Business rule: Validate rating
        if rating < 1 or rating > 5:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Rating must be between 1 and 5"
            )
        
        # Update via repository
        updated_review = await self.repository.update_review(review_id, rating, comment)
        
        return self._review_to_dict(updated_review)
    
    async def delete_review(self, review_id: str, user_id: str):
        """
        Delete a review
        Business logic: Check ownership before deletion
        """
        # Get existing review
        review = await self.repository.get_review_by_id(review_id)
        
        if not review:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Review not found"
            )
        
        # Business rule: Check ownership
        if str(review.user_id) != user_id:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You can only delete your own reviews"
            )
        
        # Delete via repository
        return await self.repository.delete_review(review_id)
    
    async def get_user_reviews(self, user_id: str):
        """Get all reviews by a specific user"""
        reviews = await self.repository.get_reviews_by_user(user_id)
        return [self._review_to_dict(review) for review in reviews]
