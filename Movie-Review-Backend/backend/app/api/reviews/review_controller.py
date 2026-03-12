"""
Review Controller - Request/Response Handling
Validates input, handles HTTP concerns, calls service layer
"""
from fastapi import HTTPException, status
from bson import ObjectId
from app.schemas.review_schema import ReviewCreate
from app.api.reviews.review_service import ReviewService


class ReviewController:
    """
    Controller handles:
    - Input validation
    - HTTP status codes
    - Error responses
    - Authentication checks
    - Calling service layer
    """
    
    def __init__(self):
        self.service = ReviewService()
    
    async def get_reviews_for_movie(self, movie_id: str):
        """Get all reviews for a specific movie"""
        try:
            # Validate movie ID format
            if not ObjectId.is_valid(movie_id):
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid movie ID format"
                )
            
            # Call service
            reviews = await self.service.get_movie_reviews(movie_id)
            
            return {
                "success": True,
                "data": reviews
            }
            
        except HTTPException:
            raise
        except Exception as e:
            print(f"ERROR in get_reviews_for_movie: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to fetch reviews: {str(e)}"
            )
    
    async def create_review(self, review_data: ReviewCreate, current_user: dict):
        """Create a new review"""
        try:
            # Check if user is admin (admins cannot write reviews)
            if current_user.get('is_admin', False):
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Admins cannot submit reviews. Only regular users can write reviews."
                )
            
            # Validate movie ID format
            if not ObjectId.is_valid(review_data.movie_id):
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid movie ID format"
                )
            
            # Extract user ID from token
            user_id = str(current_user.get('sub'))
            if not user_id:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Invalid user token"
                )
            
            print(f"Creating review - User: {user_id}, Movie: {review_data.movie_id}")
            
            # Call service to create review
            review = await self.service.create_review(
                movie_id=review_data.movie_id,
                user_id=user_id,
                rating=review_data.rating,
                comment=review_data.comment
            )
            
            print(f"Review created successfully: {review['_id']}")
            
            return {
                "success": True,
                "data": review
            }
            
        except HTTPException:
            raise
        except Exception as e:
            print(f"ERROR in create_review: {type(e).__name__}: {str(e)}")
            import traceback
            traceback.print_exc()
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to create review: {str(e)}"
            )
    
    async def update_review(self, review_id: str, rating: int, comment: str, current_user: dict):
        """Update an existing review"""
        try:
            # Check if user is admin
            if current_user.get('is_admin', False):
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Admins cannot update reviews."
                )
            
            # Validate review ID
            if not ObjectId.is_valid(review_id):
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid review ID format"
                )
            
            # Get user ID
            user_id = str(current_user.get('sub'))
            
            # Call service to update review (includes ownership check)
            review = await self.service.update_review(
                review_id=review_id,
                user_id=user_id,
                rating=rating,
                comment=comment
            )
            
            return {
                "success": True,
                "data": review
            }
            
        except HTTPException:
            raise
        except Exception as e:
            print(f"ERROR in update_review: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to update review: {str(e)}"
            )
    
    async def delete_review(self, review_id: str, current_user: dict):
        """Delete a review"""
        try:
            # Validate review ID
            if not ObjectId.is_valid(review_id):
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Invalid review ID format"
                )
            
            # Get user ID
            user_id = str(current_user.get('sub'))
            
            # Call service to delete review (includes ownership check)
            deleted = await self.service.delete_review(review_id, user_id)
            
            if deleted:
                return {
                    "success": True,
                    "message": "Review deleted successfully"
                }
            else:
                raise HTTPException(
                    status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                    detail="Failed to delete review"
                )
                
        except HTTPException:
            raise
        except Exception as e:
            print(f"ERROR in delete_review: {str(e)}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to delete review: {str(e)}"
            )
