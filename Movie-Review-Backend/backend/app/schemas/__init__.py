"""
Schemas Package
---------------
Schemas define the structure of data for API requests and responses.

Difference between Models and Schemas:
- MODELS: Define database structure (what we STORE)
- SCHEMAS: Define API request/response structure (what we SEND/RECEIVE)

Example: User model has 'password' field, but UserResponse schema won't
         (we never send passwords back to clients!)
"""

from app.schemas.user_schema import (
    UserRegister,
    UserLogin,
    UserResponse,
    UserUpdate,
    TokenResponse,
)

from app.schemas.movie_schema import (
    MovieBase,
    MovieCreate,
    MovieUpdate,
    Movie,
    PaginationInfo,
    MoviesListResponse,
    MovieResponse,
)

from app.schemas.review_schema import (
    ReviewCreate,
    Review,
    ReviewsListResponse,
    ReviewResponse,
)

__all__ = [
    # User
    "UserRegister",
    "UserLogin",
    "UserResponse",
    "UserUpdate",
    "TokenResponse",
    # Movie
    "MovieBase",
    "MovieCreate",
    "MovieUpdate",
    "Movie",
    "PaginationInfo",
    "MoviesListResponse",
    "MovieResponse",
    # Review
    "ReviewCreate",
    "Review",
    "ReviewsListResponse",
    "ReviewResponse",
]
