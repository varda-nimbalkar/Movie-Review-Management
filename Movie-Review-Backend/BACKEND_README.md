# Movie Review Management System - Backend

A FastAPI-based backend service for the Movie Review Management System, providing RESTful APIs for authentication, movie management, and review functionality.

## 📋 Table of Contents
- [Tech Stack](#tech-stack)
- [Feature Ownership](#feature-ownership)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Branch Strategy](#branch-strategy)
- [API Documentation](#api-documentation)
- [Environment Variables](#environment-variables)
- [Development Guidelines](#development-guidelines)

---

## 🛠 Tech Stack

- **Framework**: FastAPI (Python 3.9+)
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Libraries**:
  - Motor (Async MongoDB driver)
  - Pydantic (Data validation)
  - Python-Jose (JWT handling)
  - Passlib (Password hashing with bcrypt)
  - Python-multipart (File upload handling)

---

## 👥 Feature Ownership

| Person | Features | Responsibilities |
|--------|----------|------------------|
| **Person 1** | Authentication + Profile | Register, Login, JWT, User schema, Forgot password, Profile image (base64) |
| **Person 2** | Movie Management (Admin) | Movie schema, Image upload path, CRUD APIs |
| **Person 3** | Movie Viewing | GET movies, GET movie by ID, Pagination |
| **Person 4** | Reviews System | Review schema, Review CRUD APIs |

---

## 📁 Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py                    # FastAPI application entry point
│   ├── config.py                  # Configuration and environment variables
│   ├── database.py                # MongoDB connection setup
│   │
│   ├── models/                    # Pydantic models
│   │   ├── __init__.py
│   │   ├── user.py               # User schema (Person 1)
│   │   ├── movie.py              # Movie schema (Person 2)
│   │   └── review.py             # Review schema (Person 4)
│   │
│   ├── schemas/                   # Request/Response schemas
│   │   ├── __init__.py
│   │   ├── user_schema.py        # User DTO schemas
│   │   ├── movie_schema.py       # Movie DTO schemas
│   │   └── review_schema.py      # Review DTO schemas
│   │
│   ├── routes/                    # API endpoints
│   │   ├── __init__.py
│   │   ├── auth.py               # Auth routes (Person 1)
│   │   ├── user.py               # User/Profile routes (Person 1)
│   │   ├── movie.py              # Movie CRUD routes (Person 2, Person 3)
│   │   └── review.py             # Review routes (Person 4)
│   │
│   ├── services/                  # Business logic
│   │   ├── __init__.py
│   │   ├── auth_service.py       # Auth logic (Person 1)
│   │   ├── user_service.py       # User logic (Person 1)
│   │   ├── movie_service.py      # Movie logic (Person 2, Person 3)
│   │   └── review_service.py     # Review logic (Person 4)
│   │
│   ├── utils/                     # Utility functions
│   │   ├── __init__.py
│   │   ├── jwt_handler.py        # JWT utilities (Person 1)
│   │   ├── password_handler.py   # Password hashing (Person 1)
│   │   ├── email_handler.py      # Email utilities (Person 1)
│   │   └── image_handler.py      # Image processing (Person 1, Person 2)
│   │
│   └── middleware/                # Custom middleware
│       ├── __init__.py
│       └── auth_middleware.py    # JWT verification (Person 1)
│
├── tests/                         # Test files
│   ├── __init__.py
│   ├── test_auth.py
│   ├── test_movies.py
│   └── test_reviews.py
│
├── requirements.txt               # Python dependencies
├── .env.example                   # Example environment variables
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Python 3.9 or higher
- MongoDB (local or MongoDB Atlas)
- pip (Python package manager)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Aditya-Takawale/Movie-Review-Backend.git
   cd Movie-Review-Backend
   ```

2. **Create a virtual environment**
   ```bash
   # Windows
   python -m venv venv
   venv\Scripts\activate

   # Linux/Mac
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**
   ```bash
   # Copy the example env file
   cp .env.example .env
   
   # Edit .env with your configuration
   ```

5. **Run the application**
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

6. **Access the API**
   - API Base URL: `http://localhost:8000`
   - Interactive API Docs: `http://localhost:8000/docs`
   - Alternative Docs: `http://localhost:8000/redoc`

---

## 🌿 Branch Strategy

### Main Branches
- `main` - Production-ready code
- `develop` - Integration branch for features

### Feature Branches (Person 1 - Authentication & Profile)

#### Authentication Features
```bash
# User Registration
git checkout -b feature/auth-register

# User Login
git checkout -b feature/auth-login

# JWT Token Management
git checkout -b feature/auth-jwt

# Forgot/Reset Password
git checkout -b feature/auth-forgot-password
```

#### Profile Features
```bash
# User Profile Management
git checkout -b feature/user-profile

# Profile Image Upload (Base64)
git checkout -b feature/profile-image

# User Schema
git checkout -b feature/user-schema
```

### Feature Branches (Other Team Members)

#### Person 2 - Movie Management
```bash
feature/movie-schema
feature/movie-create
feature/movie-update
feature/movie-delete
feature/movie-image-upload
```

#### Person 3 - Movie Viewing
```bash
feature/movie-list
feature/movie-detail
feature/movie-pagination
feature/movie-search
```

#### Person 4 - Reviews System
```bash
feature/review-schema
feature/review-create
feature/review-update
feature/review-delete
feature/review-list
```

### Git Workflow
```bash
# 1. Create feature branch from develop
git checkout develop
git pull origin develop
git checkout -b feature/your-feature-name

# 2. Work on your feature and commit changes
git add .
git commit -m "feat: description of changes"

# 3. Push to remote
git push origin feature/your-feature-name

# 4. Create Pull Request to develop branch
# 5. After review and approval, merge to develop
# 6. Periodically, develop is merged to main for releases
```

---

## 📚 API Documentation

### Authentication Endpoints (Person 1)

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "full_name": "John Doe"
}
```

**Response:**
```json
{
  "message": "User registered successfully",
  "user_id": "507f1f77bcf86cd799439011"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "johndoe",
    "email": "john@example.com"
  }
}
```

#### Forgot Password
```http
POST /api/auth/forgot-password
Content-Type: application/json

{
  "email": "john@example.com"
}
```

#### Reset Password
```http
POST /api/auth/reset-password
Content-Type: application/json

{
  "reset_token": "token_from_email",
  "new_password": "NewSecurePass123!"
}
```

### User Profile Endpoints (Person 1)

#### Get Profile
```http
GET /api/users/profile
Authorization: Bearer {access_token}
```

#### Update Profile
```http
PUT /api/users/profile
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "full_name": "John Updated Doe",
  "bio": "Movie enthusiast"
}
```

#### Upload Profile Image
```http
PUT /api/users/profile/image
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "image_base64": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
}
```

### Movie Endpoints (Person 2 & 3)

#### Create Movie (Admin - Person 2)
```http
POST /api/movies
Authorization: Bearer {admin_token}
Content-Type: application/json

{
  "title": "The Shawshank Redemption",
  "description": "Two imprisoned men bond...",
  "genre": ["Drama"],
  "release_year": 1994,
  "director": "Frank Darabont",
  "image_path": "/uploads/movies/shawshank.jpg"
}
```

#### Get All Movies (Person 3)
```http
GET /api/movies?page=1&limit=10&sort=release_year&order=desc
```

#### Get Movie by ID (Person 3)
```http
GET /api/movies/{movie_id}
```

### Review Endpoints (Person 4)

#### Create Review
```http
POST /api/reviews
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "movie_id": "507f1f77bcf86cd799439011",
  "rating": 5,
  "comment": "Amazing movie!"
}
```

#### Get Reviews for Movie
```http
GET /api/movies/{movie_id}/reviews?page=1&limit=10
```

---

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
# Application
APP_NAME=Movie Review Backend
DEBUG=True
API_VERSION=v1

# Server
HOST=0.0.0.0
PORT=8000

# Database (Person 1)
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=movie_review_db

# JWT Configuration (Person 1)
SECRET_KEY=your-secret-key-here-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7

# Email Configuration (Person 1 - Forgot Password)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-email@gmail.com
SMTP_PASSWORD=your-app-password
EMAIL_FROM=noreply@moviereview.com

# CORS Settings
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173

# File Upload (Person 2)
UPLOAD_DIR=uploads
MAX_FILE_SIZE=5242880  # 5MB in bytes

# Password Reset (Person 1)
RESET_TOKEN_EXPIRE_HOURS=1
```

---

## 💻 Development Guidelines

### Code Style
- Follow **PEP 8** style guide for Python code
- Use **type hints** for function parameters and return values
- Write **docstrings** for all functions and classes
- Keep functions **small and focused** on single responsibility

### Commit Message Convention
```
feat: Add user registration endpoint
fix: Resolve JWT token expiration issue
docs: Update API documentation
refactor: Simplify password hashing logic
test: Add tests for authentication
```

### Testing
```bash
# Run all tests
pytest

# Run with coverage
pytest --cov=app tests/

# Run specific test file
pytest tests/test_auth.py
```

### Database Schema Examples

#### User Schema (Person 1)
```python
{
  "_id": ObjectId("507f1f77bcf86cd799439011"),
  "username": "johndoe",
  "email": "john@example.com",
  "password_hash": "$2b$12$...",
  "full_name": "John Doe",
  "profile_image_base64": "data:image/png;base64,...",
  "bio": "Movie lover",
  "is_active": true,
  "is_admin": false,
  "created_at": "2026-01-28T10:00:00Z",
  "updated_at": "2026-01-28T10:00:00Z"
}
```

#### Movie Schema (Person 2)
```python
{
  "_id": ObjectId("507f1f77bcf86cd799439012"),
  "title": "The Shawshank Redemption",
  "description": "Two imprisoned men bond over...",
  "genre": ["Drama"],
  "release_year": 1994,
  "director": "Frank Darabont",
  "image_path": "/uploads/movies/shawshank.jpg",
  "created_by": ObjectId("507f1f77bcf86cd799439011"),
  "created_at": "2026-01-28T10:00:00Z",
  "updated_at": "2026-01-28T10:00:00Z"
}
```

#### Review Schema (Person 4)
```python
{
  "_id": ObjectId("507f1f77bcf86cd799439013"),
  "movie_id": ObjectId("507f1f77bcf86cd799439012"),
  "user_id": ObjectId("507f1f77bcf86cd799439011"),
  "rating": 5,
  "comment": "Amazing movie!",
  "created_at": "2026-01-28T10:00:00Z",
  "updated_at": "2026-01-28T10:00:00Z"
}
```

---

## 🤝 Integration with Frontend

### CORS Configuration
The backend is configured to accept requests from the frontend running on:
- `http://localhost:3000` (React default)
- `http://localhost:5173` (Vite default)

### Working with Both Repos

1. **Backend Setup** (This repo)
   ```bash
   cd Movie-Review-Backend
   python -m venv venv
   venv\Scripts\activate  # Windows
   pip install -r requirements.txt
   uvicorn app.main:app --reload
   ```

2. **Frontend Setup** (Separate repo)
   ```bash
   cd Movie-Review-Frontend
   npm install
   npm run dev
   ```

3. **Running Both Together**
   - Backend runs on: `http://localhost:8000`
   - Frontend runs on: `http://localhost:3000` or `http://localhost:5173`
   - Frontend makes API calls to backend endpoints

---

## 📝 Person 1 Checklist (Authentication & Profile)

### Backend Tasks
- [ ] Set up project structure
- [ ] Configure MongoDB connection
- [ ] Create User model/schema
- [ ] Implement password hashing utility
- [ ] Implement JWT token generation/verification
- [ ] Create registration endpoint
- [ ] Create login endpoint
- [ ] Create forgot password endpoint
- [ ] Create reset password endpoint
- [ ] Create get profile endpoint
- [ ] Create update profile endpoint
- [ ] Implement profile image base64 storage
- [ ] Create authentication middleware
- [ ] Write unit tests for auth endpoints
- [ ] Update API documentation

---

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Failed**
   - Ensure MongoDB is running
   - Check `MONGODB_URL` in `.env`
   - Verify network connectivity

2. **JWT Token Invalid**
   - Check `SECRET_KEY` configuration
   - Verify token hasn't expired
   - Ensure token format: `Bearer <token>`

3. **CORS Errors**
   - Add frontend URL to `ALLOWED_ORIGINS`
   - Restart backend server after changes

---

## 📞 Support

For issues or questions:
- Create an issue in this repository
- Contact: Person 1 (Authentication & Profile lead)

---

## 📄 License

This project is part of a collaborative assignment for educational purposes.

---

**Happy Coding! 🚀**
