"""
Review Router - API Endpoints Only
Handles HTTP routing and delegates to controller
"""
from fastapi import APIRouter, Depends, HTTPException, status, Path, Body
from app.schemas.review_schema import (
    ReviewCreate,
    ReviewResponse,
    ReviewsListResponse,
)
from app.utils.jwt_utils import get_current_user
from app.api.reviews.review_controller import ReviewController

router = APIRouter()

# Initialize controller
review_controller = ReviewController()


@router.get("/movie/{movie_id}", response_model=ReviewsListResponse)
async def get_reviews_for_movie(movie_id: str = Path(...)):
    """Get all reviews for a movie - No auth required"""
    return await review_controller.get_reviews_for_movie(movie_id)


@router.post("", response_model=ReviewResponse, status_code=status.HTTP_201_CREATED)
async def create_review(
    review_data: ReviewCreate = Body(...),
    current_user: dict = Depends(get_current_user),
):
    """Create a new review - Requires authentication"""
    return await review_controller.create_review(review_data, current_user)


@router.put("/{review_id}", response_model=ReviewResponse)
async def update_review(
    review_id: str = Path(...),
    rating: int = Body(..., ge=1, le=5),
    comment: str = Body(None, max_length=2000),
    current_user: dict = Depends(get_current_user),
):
    """Update a review - Owner only"""
    return await review_controller.update_review(review_id, rating, comment, current_user)


@router.delete("/{review_id}", status_code=status.HTTP_200_OK)
async def delete_review(
    review_id: str = Path(...),
    current_user: dict = Depends(get_current_user),
):
    """Delete a review - Owner only"""
    return await review_controller.delete_review(review_id, current_user)
