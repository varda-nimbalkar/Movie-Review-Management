import os
import uuid
from fastapi import APIRouter, Form, HTTPException, Query, UploadFile, File
from typing import Optional
from fastapi.params import Depends
from app.api.movies.movie_controller import MovieController
from app.schemas.movie_schema import MoviesListResponse, MovieResponse
from app.api.auth.auth_service import admin_required
from app.utils.jwt_utils import get_current_user

# Router
router = APIRouter(tags=["Movies (Admin)"])

# Image directory
IMAGE_DIR = "static/movies"
os.makedirs(IMAGE_DIR, exist_ok=True)

# ------------------- GET ALL MOVIES -------------------
@router.get("", response_model=MoviesListResponse)
async def get_all_movies(
    page: int = Query(1, ge=1, description="Page number, starts from 1"),
    limit: int = Query(10, ge=1, le=100, description="Number of movies per page, max 100"),
    search: Optional[str] = Query(None, description="Search keyword for title or description"),
    genre: Optional[str] = Query(None, description="Filter by genre (case-insensitive)"),
    sort_by: str = Query("created_at", description="Field to sort by"),
    sort_order: str = Query("desc", description="desc for descending, asc for ascending"),
    current_user: dict = Depends(get_current_user)  # ✅ LOGIN REQUIRED
):
    sort_order_int = -1 if sort_order.lower() in ["desc", "descending", "-1"] else 1
    response = await MovieController.get_all_movies(
        page=page,
        limit=limit,
        search=search,
        genre=genre,
        sort_by=sort_by,
        sort_order=sort_order_int
    )
    return response

# ------------------- GET MOVIE BY ID -------------------
@router.get("/{movie_id}", response_model=MovieResponse)
async def get_movie_by_id(
    movie_id: str,
    current_user: dict = Depends(get_current_user)  
):
    return await MovieController.get_movie_detail(movie_id)


# ------------------- ADD MOVIE (ADMIN) -------------------
@router.post("", response_model=MovieResponse)
async def add_movie(
    title: str = Form(...),
    description: str = Form(...),
    genre: str = Form(...),
    release_year: int = Form(...),
    image: UploadFile = File(...),
    _admin=Depends(admin_required)
):
    genre_list = [g.strip() for g in genre.split(",")]

    image_name = f"{uuid.uuid4()}_{image.filename}"
    image_path = os.path.join(IMAGE_DIR, image_name)
    with open(image_path, "wb") as buffer:
        buffer.write(await image.read())

    movie_data = {
        "title": title,
        "description": description,
        "genre": genre_list,
        "release_year": release_year,
        "poster_image": f"/static/movies/{image_name}"
    }

    return await MovieController.create_movie(movie_data)

# ------------------- UPDATE MOVIE (ADMIN) -------------------
@router.put("/{movie_id}", response_model=MovieResponse)
async def update_movie(
    movie_id: str,
    title: Optional[str] = Form(None),
    description: Optional[str] = Form(None),
    genre: Optional[str] = Form(None),
    release_year: Optional[int] = Form(None),
    director: Optional[str] = Form(None),
    image: Optional[UploadFile] = File(None),
    _admin=Depends(admin_required)
):
    update_data = {}

    if title is not None:
        if len(title.strip()) < 2:
            raise HTTPException(400, "Title must be at least 2 characters")
        update_data["title"] = title.strip()

    if description is not None:
        update_data["description"] = description.strip()

    if director is not None:
        update_data["director"] = director.strip()

    if genre is not None:
        update_data["genre"] = [g.strip() for g in genre.split(",") if g.strip()]

    if release_year is not None:
        if release_year < 1900 or release_year > 2100:
            raise HTTPException(400, "Invalid release year")
        update_data["release_year"] = release_year

    if image:
        file_ext = image.filename.split(".")[-1].lower()
        if file_ext not in ["jpg", "jpeg", "png", "webp"]:
            raise HTTPException(400, "Invalid image format")

        image_name = f"{uuid.uuid4()}.{file_ext}"
        image_path = os.path.join(IMAGE_DIR, image_name)
        with open(image_path, "wb") as buffer:
            buffer.write(await image.read())

        update_data["poster_image"] = f"/static/movies/{image_name}"

    if not update_data:
        raise HTTPException(400, "No valid fields provided for update")

    updated_movie = await MovieController.update_movie(movie_id, update_data)
    if not updated_movie:
        raise HTTPException(404, "Movie not found")

    return updated_movie

# ------------------- DELETE MOVIE (ADMIN) -------------------
@router.delete("/{movie_id}")
async def delete_movie(
    movie_id: str,
    _admin=Depends(admin_required)
):
    await MovieController.delete_movie(movie_id)
    return {"message": "Movie deleted successfully"}
