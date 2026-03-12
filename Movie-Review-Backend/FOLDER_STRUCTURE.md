# Movie Review Management System - Folder Structure

## 📁 Complete Project Structure (Layered Architecture)

```
Movie-Review-Management-System/
│
├── backend/                              # FastAPI Backend
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                      # FastAPI app entry point
│   │   │
│   │   ├── api/                         # API Layer - Feature-specific endpoints
│   │   │   ├── __init__.py
│   │   │   │
│   │   │   ├── auth/                    # Authentication endpoints
│   │   │   │   ├── __init__.py
│   │   │   │   ├── auth_controller.py   # Request/Response handling
│   │   │   │   ├── auth_router.py       # Route definitions
│   │   │   │   └── auth_service.py      # Business logic
│   │   │   │
│   │   │   ├── users/                   # User management endpoints
│   │   │   │   ├── __init__.py
│   │   │   │   ├── user_controller.py
│   │   │   │   ├── user_router.py
│   │   │   │   └── user_service.py
│   │   │   │
│   │   │   ├── movies/                  # Movie endpoints
│   │   │   │   ├── __init__.py
│   │   │   │   ├── movie_controller.py
│   │   │   │   ├── movie_router.py
│   │   │   │   └── movie_service.py
│   │   │   │
│   │   │   └── reviews/                 # Review endpoints
│   │   │       ├── __init__.py
│   │   │       ├── review_controller.py
│   │   │       ├── review_router.py
│   │   │       └── review_service.py
│   │   │
│   │   ├── database/                    # Database Layer
│   │   │   ├── __init__.py
│   │   │   ├── connection.py            # MongoDB connection setup
│   │   │   ├── models/                  # Pydantic models (schemas)
│   │   │   │   ├── __init__.py
│   │   │   │   ├── user_model.py
│   │   │   │   ├── movie_model.py
│   │   │   │   └── review_model.py
│   │   │   └── repositories/            # Database operations
│   │   │       ├── __init__.py
│   │   │       ├── user_repository.py
│   │   │       ├── movie_repository.py
│   │   │       └── review_repository.py
│   │   │
│   │   ├── middleware/                  # Middleware Layer
│   │   │   ├── __init__.py
│   │   │   ├── auth_middleware.py       # JWT verification
│   │   │   ├── cors_middleware.py       # CORS handling
│   │   │   └── error_handler.py         # Global error handling
│   │   │
│   │   ├── config/                      # Configuration Layer
│   │   │   ├── __init__.py
│   │   │   ├── settings.py              # Environment variables
│   │   │   └── constants.py             # App constants
│   │   │
│   │   ├── utils/                       # Utility Layer
│   │   │   ├── __init__.py
│   │   │   ├── jwt_utils.py             # JWT token functions
│   │   │   ├── password_utils.py        # Password hashing
│   │   │   ├── validators.py            # Custom validators
│   │   │   └── helpers.py               # Helper functions
│   │   │
│   │   ├── schemas/                     # Request/Response schemas
│   │   │   ├── __init__.py
│   │   │   ├── auth_schema.py           # Login/Register schemas
│   │   │   ├── user_schema.py           # User schemas
│   │   │   ├── movie_schema.py          # Movie schemas
│   │   │   └── review_schema.py         # Review schemas
│   │   │
│   │   └── exceptions/                  # Custom Exceptions
│   │       ├── __init__.py
│   │       ├── auth_exceptions.py
│   │       └── base_exceptions.py
│   │
│   ├── tests/                           # Test Layer
│   │   ├── __init__.py
│   │   ├── test_auth.py
│   │   ├── test_movies.py
│   │   ├── test_reviews.py
│   │   └── test_users.py
│   │
│   ├── .env                             # Environment variables (not in git)
│   ├── .env.example                     # Environment template
│   ├── .gitignore
│   ├── requirements.txt                 # Python dependencies
│   └── README.md
│
│
├── frontend/                            # React Frontend
│   ├── public/
│   │   ├── index.html
│   │   ├── favicon.ico
│   │   └── assets/
│   │       └── images/
│   │
│   ├── src/
│   │   ├── index.js                     # App entry point
│   │   ├── App.js                       # Main App component
│   │   │
│   │   ├── pages/                       # Page Components (Route-level)
│   │   │   ├── auth/
│   │   │   │   ├── LoginPage.jsx
│   │   │   │   ├── RegisterPage.jsx
│   │   │   │   └── ForgotPasswordPage.jsx
│   │   │   │
│   │   │   ├── movies/
│   │   │   │   ├── MovieListPage.jsx
│   │   │   │   ├── MovieDetailPage.jsx
│   │   │   │   └── AddMoviePage.jsx
│   │   │   │
│   │   │   ├── profile/
│   │   │   │   ├── ProfilePage.jsx
│   │   │   │   └── EditProfilePage.jsx
│   │   │   │
│   │   │   └── reviews/
│   │   │       └── MyReviewsPage.jsx
│   │   │
│   │   ├── components/                  # Reusable Components Layer
│   │   │   ├── common/                  # Generic reusable components
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   ├── Spinner.jsx
│   │   │   │   └── Navbar.jsx
│   │   │   │
│   │   │   ├── auth/                    # Auth-specific components
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   ├── RegisterForm.jsx
│   │   │   │   └── ProtectedRoute.jsx
│   │   │   │
│   │   │   ├── movies/                  # Movie-specific components
│   │   │   │   ├── MovieCard.jsx
│   │   │   │   ├── MovieGrid.jsx
│   │   │   │   ├── MovieDetails.jsx
│   │   │   │   └── MovieForm.jsx
│   │   │   │
│   │   │   └── reviews/                 # Review-specific components
│   │   │       ├── ReviewCard.jsx
│   │   │       ├── ReviewList.jsx
│   │   │       ├── ReviewForm.jsx
│   │   │       └── RatingStars.jsx
│   │   │
│   │   ├── services/                    # API Service Layer
│   │   │   ├── api.js                   # Axios instance & interceptors
│   │   │   ├── authService.js           # Auth API calls
│   │   │   ├── userService.js           # User API calls
│   │   │   ├── movieService.js          # Movie API calls
│   │   │   └── reviewService.js         # Review API calls
│   │   │
│   │   ├── context/                     # State Management Layer
│   │   │   ├── AuthContext.jsx          # Authentication state
│   │   │   ├── MovieContext.jsx         # Movie state
│   │   │   └── ThemeContext.jsx         # Theme state
│   │   │
│   │   ├── hooks/                       # Custom Hooks Layer
│   │   │   ├── useAuth.js               # Auth hook
│   │   │   ├── useMovies.js             # Movies hook
│   │   │   ├── useReviews.js            # Reviews hook
│   │   │   └── useForm.js               # Form handling hook
│   │   │
│   │   ├── utils/                       # Utility Layer
│   │   │   ├── validators.js            # Form validators
│   │   │   ├── formatters.js            # Date/number formatters
│   │   │   ├── constants.js             # App constants
│   │   │   └── helpers.js               # Helper functions
│   │   │
│   │   ├── routes/                      # Routing Layer
│   │   │   ├── AppRoutes.jsx            # All route definitions
│   │   │   └── routePaths.js            # Route path constants
│   │   │
│   │   ├── styles/                      # Styling Layer
│   │   │   ├── global.css               # Global styles
│   │   │   ├── variables.css            # CSS variables
│   │   │   └── themes/
│   │   │       ├── light.css
│   │   │       └── dark.css
│   │   │
│   │   └── config/                      # Configuration Layer
│   │       ├── apiConfig.js             # API endpoints
│   │       └── appConfig.js             # App settings
│   │
│   ├── .env                             # Environment variables (not in git)
│   ├── .env.example                     # Environment template
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
│
├── docs/                                # Documentation
│   ├── API.md                           # API documentation
│   ├── SETUP.md                         # Setup instructions
│   └── CONTRIBUTING.md                  # Contribution guidelines
│
├── .gitignore
├── README.md
└── FOLDER_STRUCTURE.md                  # This file
```

---

## 🎯 Key Architecture Principles

### Backend (FastAPI - Layered Architecture)

**1. API Layer** (`api/`)
- Organized by feature (auth, users, movies, reviews)
- Each feature has:
  - **Controller**: Handles HTTP requests/responses
  - **Router**: Defines route endpoints
  - **Service**: Contains business logic

**2. Database Layer** (`database/`)
- **Models**: Pydantic schemas for validation
- **Repositories**: Direct database operations (CRUD)
- **Connection**: MongoDB connection management

**3. Middleware Layer** (`middleware/`)
- Authentication, CORS, error handling
- Applied globally across all routes

**4. Configuration Layer** (`config/`)
- Environment variables
- App settings and constants

**5. Utility Layer** (`utils/`)
- Reusable helper functions
- JWT, password hashing, validators

**6. Schema Layer** (`schemas/`)
- Request/Response validation schemas
- Separate from database models

---

### Frontend (React - Layered Architecture)

**1. Pages Layer** (`pages/`)
- Top-level route components
- One folder per feature area
- Composed of smaller components

**2. Components Layer** (`components/`)
- Reusable UI components
- Organized by feature (auth, movies, reviews)
- Common components used everywhere

**3. Services Layer** (`services/`)
- All API calls
- Axios interceptors
- HTTP request/response handling

**4. State Management Layer** (`context/`)
- React Context for global state
- Authentication, theme, etc.

**5. Hooks Layer** (`hooks/`)
- Custom React hooks
- Reusable stateful logic

**6. Routing Layer** (`routes/`)
- All route definitions
- Protected route logic

**7. Utils Layer** (`utils/`)
- Helper functions
- Validators, formatters, constants

---

## 👥 Team Work Distribution

### Backend 1 (Auth + User + JWT + Middleware)
**Works on:**
- `api/auth/` - All auth endpoints
- `api/users/` - All user endpoints
- `middleware/auth_middleware.py` - JWT verification
- `utils/jwt_utils.py` - JWT functions
- `utils/password_utils.py` - Password hashing
- `database/models/user_model.py` - User schema
- `database/repositories/user_repository.py` - User DB operations

### Backend 2 (Movies + Reviews + Models) - YOU
**Works on:**
- `api/movies/` - All movie endpoints
- `api/reviews/` - All review endpoints
- `database/models/movie_model.py` - Movie schema
- `database/models/review_model.py` - Review schema
- `database/repositories/movie_repository.py` - Movie DB operations
- `database/repositories/review_repository.py` - Review DB operations
- `database/connection.py` - MongoDB setup

### Frontend 1 (Auth + Profile + Interceptor)
**Works on:**
- `pages/auth/` - Login, Register pages
- `pages/profile/` - Profile pages
- `components/auth/` - Auth components
- `services/api.js` - Axios setup & interceptors
- `services/authService.js` - Auth API calls
- `context/AuthContext.jsx` - Auth state
- `hooks/useAuth.js` - Auth hook

### Frontend 2 (Movie List + Detail + Review UI)
**Works on:**
- `pages/movies/` - Movie pages
- `pages/reviews/` - Review pages
- `components/movies/` - Movie components
- `components/reviews/` - Review components
- `services/movieService.js` - Movie API calls
- `services/reviewService.js` - Review API calls
- `hooks/useMovies.js` - Movies hook
- `hooks/useReviews.js` - Reviews hook

---

## 📝 Notes

1. **Layered Architecture** = Separation of concerns
   - Each layer has a specific responsibility
   - Easy to test and maintain
   - Clear dependencies

2. **Backend Pattern**: Router → Controller → Service → Repository → Database
   - Router: Defines endpoints
   - Controller: Handles HTTP
   - Service: Business logic
   - Repository: Database operations

3. **Frontend Pattern**: Page → Components → Services → API
   - Pages: Route-level components
   - Components: Reusable UI
   - Services: API communication
   - Context: Global state

4. **Shared Layers**:
   - Both have `utils/` for helpers
   - Both have `config/` for settings
   - Both separate concerns clearly

---

## ✅ Review with Your Team

- [ ] Does this structure make sense for your project?
- [ ] Are the responsibilities clear for each team member?
- [ ] Any additional folders needed?
- [ ] Any changes to naming conventions?

Once approved, I'll create the complete folder structure! 🚀
