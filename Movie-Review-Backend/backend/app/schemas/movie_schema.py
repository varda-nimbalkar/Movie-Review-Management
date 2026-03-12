"""
Movie Schemas
These define how movie data looks in API requests and responses
"""
from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

CURRENT_YEAR = datetime.now().year


class MovieBase(BaseModel):
    """Base movie fields used in both create and update"""
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=1, max_length=2000)
    genre: List[str] = Field(..., min_items=1)
    release_year: int = Field(..., ge=1900, le=CURRENT_YEAR+5)  # Allow future releases up to 5 years from now



class MovieCreate(MovieBase):
    """Schema for creating a new movie"""
    pass


class MovieUpdate(BaseModel):
    """Schema for updating a movie"""
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = Field(None, min_length=1, max_length=2000)
    genre: Optional[List[str]] = None
    director: Optional[str] = None
    release_year: Optional[int] = Field(None, ge=1900, le=CURRENT_YEAR+5)
    duration_minutes: Optional[int] = Field(None, ge=1, le=500)
    language: Optional[str] = None
    trailer_url: Optional[str] = None


class Movie(MovieBase):
    """
    Complete movie data returned in responses
    This is what your GET endpoints will return
    """
    id: str = Field(alias="_id")
    poster_image: Optional[str] = None
    created_by: Optional[str] = None
    average_rating: float = 0.0
    total_reviews: int = 0
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    
    class Config:
        populate_by_name = True


class PaginationInfo(BaseModel):
    """Pagination metadata"""
    current_page: int
    total_pages: int
    total_movies: int
    limit: int


class MoviesListResponse(BaseModel):
    """Response format for GET /movies (list with pagination)"""
    success: bool
    data: List[Movie]
    pagination: PaginationInfo


class MovieResponse(BaseModel):
    """Response format for GET /movies/{id} (single movie)"""
    success: bool
    data: Movie

# ------------------------
# Admin CREATE request
# ------------------------
class MovieCreateRequest(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=1, max_length=2000)
    genre: List[str] = Field(default_factory=list)

    director: Optional[str] = None
    release_year: Optional[int] = Field(None, ge=1900, le=CURRENT_YEAR+5)
    duration_minutes: Optional[int] = Field(None, ge=1, le=500)
    language: Optional[str] = None
    poster_image: Optional[str] = None
    trailer_url: Optional[str] = None


# ------------------------
# Admin UPDATE request (IMPORTANT)
# ------------------------
class MovieUpdateRequest(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = Field(None, min_length=1, max_length=2000)
    genre: Optional[List[str]] = None

    director: Optional[str] = None
    release_year: Optional[int] = Field(None, ge=1900, le=CURRENT_YEAR+5)
    duration_minutes: Optional[int] = Field(None, ge=1, le=500)
    language: Optional[str] = None
    poster_image: Optional[str] = None
    trailer_url: Optional[str] = None

    def to_update_dict(self):
        """
        Converts only provided fields into update dict
        (VERY IMPORTANT for PATCH/PUT)
        """
        data = self.dict(exclude_unset=True)
        data["updated_at"] = datetime.utcnow()
        return data