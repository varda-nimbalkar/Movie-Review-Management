# Movie Review Management System - Backend

[![Python](https://img.shields.io/badge/Python-3.9+-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-green.svg)](https://fastapi.tiangolo.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Latest-green.svg)](https://www.mongodb.com/)

A FastAPI-based RESTful API backend for the Movie Review Management System, built with a layered architecture following industry best practices.

## 📋 Table of Contents
- [Team Members](#team-members)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [API Documentation](#api-documentation)
- [Development Workflow](#development-workflow)
- [GitHub Repository](#github-repository)

---

## 👥 Team Members

| Person | Name | Role | Responsibilities |
|--------|------|------|------------------|
| **Person 1** | **Aditya Takawale** | Authentication & User Management | JWT, Login/Register, User Profile, Middleware |
| **Person 2** | **Vardha Nimbalkar** | Movie Management (Admin) | Movie CRUD, Admin Features, Image Upload |
| **Person 3** | **Sohan Kurane** | Movie Viewing | Movie List, Pagination, Search, Filters |
| **Person 4** | **Anirudha Patil** | Reviews System | Review CRUD, Ratings, User Reviews |

---

## 🏗 Architecture

This project follows a **Layered MVC Architecture** with clear separation of concerns:

```
📦 Layered Architecture
├── 🎯 API Layer (Controllers/Routers)
├── 💼 Service Layer (Business Logic)
├── 🗄️ Repository Layer (Data Access)
├── 📊 Models Layer (Pydantic Models)
├── 📝 Schemas Layer (Request/Response DTOs)
└── 🔧 Utils & Middleware
```

**Benefits:**
- ✅ Clear separation of concerns
- ✅ Easy to test and maintain
- ✅ Scalable and modular
- ✅ Industry-standard pattern

---

## 🛠 Tech Stack

- **Framework**: FastAPI 0.104+
- **Database**: MongoDB (Motor - Async Driver)
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Pydantic v2
- **Password Hashing**: Passlib with Bcrypt
- **Environment**: Python 3.9+
- **Server**: Uvicorn (ASGI)

---

## 📁 Project Structure

```
Movie-Review-Backend/
├── backend/
│   └── app/
│       ├── main.py                 # FastAPI application entry point
│       ├── api/                    # API Layer - Endpoints
│       │   ├── auth/              # Person 1: Authentication endpoints
│       │   ├── users/             # Person 1: User management
│       │   ├── movies/            # Person 2 & 3: Movie endpoints
│       │   └── reviews/           # Person 4: Review endpoints
│       ├── models/                # Database models (Pydantic)
│       ├── schemas/               # Request/Response schemas
│       ├── services/              # Business logic layer
│       ├── repositories/          # Database access layer
│       ├── config/                # Configuration
│       │   ├── settings.py        # App settings
│       │   └── database.py        # MongoDB connection
│       ├── middleware/            # Custom middleware
│       ├── utils/                 # Helper functions
│       └── exceptions/            # Custom exceptions
├── .env.example                   # Environment variables template
├── requirements.txt               # Python dependencies
├── .gitignore                     # Git ignore rules
└── README.md                      # This file
```

---

## 🚀 Setup Instructions

### Prerequisites
- Python 3.9 or higher
- MongoDB (local or cloud)
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/Aditya-Takawale/Movie-Review-Backend.git
cd Movie-Review-Backend
```

### 2. Create Virtual Environment
```bash
# Windows
python -m venv .venv
.venv\Scripts\Activate.ps1

# Mac/Linux
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Configure Environment
```bash
# Copy .env.example to .env
cp .env.example .env

# Edit .env with your configuration
# Update: MONGODB_URL, SECRET_KEY, etc.
```

### 5. Run the Application
```bash
cd backend
uvicorn app.main:app --reload
```

The API will be available at: http://localhost:8000

### 6. Access API Documentation
- **Swagger UI**: http://localhost:8000/api/docs
- **ReDoc**: http://localhost:8000/api/redoc

---

## 📚 API Documentation

### Base URL
```
http://localhost:8000/api/v1
```

### Endpoints (To be implemented by team)

#### Authentication (Person 1 - Aditya)
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/forgot-password` - Request password reset

#### Users (Person 1 - Aditya)
- `GET /users/profile` - Get user profile
- `PUT /users/profile` - Update user profile
- `PUT /users/profile/image` - Upload profile image

#### Movies (Person 2 - Vardha & Person 3 - Sohan)
- `GET /movies` - Get all movies (with pagination)
- `GET /movies/{id}` - Get movie by ID
- `POST /movies` - Create movie (Admin only)
- `PUT /movies/{id}` - Update movie (Admin only)
- `DELETE /movies/{id}` - Delete movie (Admin only)

#### Reviews (Person 4 - Anirudha)
- `GET /reviews/movie/{movie_id}` - Get reviews for a movie
- `POST /reviews` - Create review
- `PUT /reviews/{id}` - Update review
- `DELETE /reviews/{id}` - Delete review

---

## 💻 Development Workflow

### Branch Strategy
We use **Git Flow** with person-specific feature branches:

```bash
main              # Production-ready code
develop           # Integration branch
feature/p1-*      # Person 1 (Aditya) features
feature/p2-*      # Person 2 (Vardha) features
feature/p3-*      # Person 3 (Sohan) features
feature/p4-*      # Person 4 (Anirudha) features
```

### Working on Features

1. **Checkout your feature branch**
   ```bash
   git checkout feature/p1-auth-login  # Example for Person 1
   ```

2. **Make your changes**
   - Work in your assigned folders (`app/api/auth/`, etc.)
   - Follow the layered architecture
   - Write clean, documented code

3. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: implement user login endpoint"
   ```

4. **Push to GitHub**
   ```bash
   git push origin feature/p1-auth-login
   ```

5. **Create Pull Request**
   - Go to GitHub
   - Create PR to `develop` branch
   - Request review from team members
   - Merge after approval

### Commit Message Format
```
<type>: <subject>

Types: feat, fix, docs, style, refactor, test, chore
Examples:
  feat: add user registration endpoint
  fix: resolve JWT token expiration issue
  docs: update API documentation
```

---

## 🔗 GitHub Repository

**Repository**: https://github.com/Aditya-Takawale/Movie-Review-Backend

**Frontend Repository**: https://github.com/Aditya-Takawale/Movie-Review-Frontend

---

## � Additional Documentation

- [Backend Git Branch Guide](BACKEND_GIT_BRANCH_GUIDE.md) - Detailed branching strategy
- [Collaboration Guide](COLLABORATION_GUIDE.md) - How to work as a team
- [Folder Structure](FOLDER_STRUCTURE.md) - Complete project structure
- [Contributing](CONTRIBUTING.md) - Contribution guidelines

---

## 🧪 Testing

```bash
# Run tests (to be implemented)
pytest

# Run with coverage
pytest --cov=app
```

---

## 🤝 Contributing

1. Pick a task from your assigned area
2. Create a feature branch from `develop`
3. Implement the feature
4. Write tests
5. Create a Pull Request
6. Get code review
7. Merge to `develop`

---

## 📝 License

This is a collaborative academic project for learning purposes.

---

## 📞 Contact

For questions or issues, please contact team members:
- **Aditya Takawale** (Person 1) - Authentication
- **Vardha Nimbalkar** (Person 2) - Movie Management
- **Sohan Kurane** (Person 3) - Movie Viewing
- **Anirudha Patil** (Person 4) - Reviews

---

**Built with ❤️ by Team Movie Review**


---

## 🚀 Getting Started

### Prerequisites
- **Backend**: Python 3.9+, pip, MongoDB (local or Atlas)
- **Frontend**: Node.js 16+, npm/yarn
- **Tools**: Git, VS Code (recommended)

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file from example
cp .env.example .env
# Edit .env with your MongoDB URI and secret key

# Run the server
uvicorn app.main:app --reload
```

Backend will run on: `http://localhost:8000`
API docs available at: `http://localhost:8000/docs`

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env
# Edit .env with backend API URL

# Run the development server
npm start
```

Frontend will run on: `http://localhost:3000`

---

## 📖 Development Guidelines

### Backend Team Guidelines

**1. API Development**
- Always define Pydantic models for request/response validation
- Use async/await for database operations
- Implement proper error handling with HTTP status codes
- Add docstrings to all functions

**2. Database Operations**
- Use Motor for async MongoDB operations
- Create indexes for frequently queried fields
- Validate data before database insertion

**3. Communication with Frontend**
- Document API endpoints immediately after creating them
- Update the API section in this README
- Inform frontend team about new endpoints
- Provide example request/response payloads

**Example API Endpoint:**
```python
@router.post("/movies", response_model=MovieResponse)
async def create_movie(movie: MovieCreate):
    """Create a new movie entry"""
    # Implementation
    pass
```

### Frontend Team Guidelines

**1. Component Development**
- Create reusable components
- Use functional components with hooks
- Implement proper prop validation
- Follow a consistent folder structure

**2. API Integration**
- Create a centralized API service file
- Handle loading states
- Implement error handling and user feedback
- Use environment variables for API URLs
