# Frontend Folder Structure

This document describes the folder structure of the Movie Review Frontend application.

## Structure Overview

```
frontend/
├── public/                          # Static assets
│   ├── index.html                   # Main HTML file
│   ├── favicon.ico                  # Favicon (to be added)
│   └── assets/
│       └── images/                  # Image assets
│
├── src/
│   ├── index.js                     # App entry point
│   ├── App.js                       # Main App component
│   ├── index.css                    # Global CSS (Tailwind)
│   │
│   ├── pages/                       # Page Components (Route-level)
│   │   ├── HomePage.jsx             # ✅ Implemented
│   │   ├── auth/
│   │   │   ├── LoginPage.jsx        # ✅ Implemented
│   │   │   ├── RegisterPage.jsx     # ✅ Implemented
│   │   │   └── ForgotPasswordPage.jsx # 🚧 Placeholder
│   │   │
│   │   ├── movies/
│   │   │   ├── MovieListPage.jsx    # 🚧 Placeholder
│   │   │   ├── MovieDetailPage.jsx  # 🚧 Placeholder
│   │   │   └── AddMoviePage.jsx     # 🚧 Placeholder
│   │   │
│   │   ├── profile/
│   │   │   ├── ProfilePage.jsx      # 🚧 Placeholder
│   │   │   └── EditProfilePage.jsx  # 🚧 Placeholder
│   │   │
│   │   └── reviews/
│   │       └── MyReviewsPage.jsx    # 🚧 Placeholder
│   │
│   ├── components/                  # Reusable Components
│   │   ├── common/                  # Generic reusable components
│   │   │   ├── Button.jsx           # 🚧 Placeholder
│   │   │   ├── Input.jsx            # 🚧 Placeholder
│   │   │   ├── Card.jsx             # 🚧 Placeholder
│   │   │   ├── Modal.jsx            # 🚧 Placeholder
│   │   │   ├── Spinner.jsx          # 🚧 Placeholder
│   │   │   ├── Navbar.jsx           # ✅ Implemented
│   │   │   └── Footer.jsx           # ✅ Implemented
│   │   │
│   │   ├── auth/                    # Auth-specific components
│   │   │   ├── LoginForm.jsx        # 🚧 Placeholder
│   │   │   ├── RegisterForm.jsx     # 🚧 Placeholder
│   │   │   └── ProtectedRoute.jsx   # ✅ Implemented
│   │   │
│   │   ├── movies/                  # Movie-specific components
│   │   │   ├── MovieCard.jsx        # ✅ Implemented
│   │   │   ├── MovieGrid.jsx        # 🚧 Placeholder
│   │   │   ├── MovieDetails.jsx     # 🚧 Placeholder
│   │   │   ├── MovieForm.jsx        # 🚧 Placeholder
│   │   │   ├── CategoryRow.jsx      # ✅ Implemented
│   │   │   ├── GenreCard.jsx        # ✅ Implemented
│   │   │   └── Hero.jsx             # ✅ Implemented
│   │   │
│   │   └── reviews/                 # Review-specific components
│   │       ├── ReviewCard.jsx       # 🚧 Placeholder
│   │       ├── ReviewList.jsx       # 🚧 Placeholder
│   │       ├── ReviewForm.jsx       # 🚧 Placeholder
│   │       └── RatingStars.jsx      # 🚧 Placeholder
│   │
│   ├── services/                    # API Service Layer
│   │   ├── api.js                   # ✅ Axios instance & interceptors
│   │   ├── authService.js           # ✅ Auth API calls
│   │   ├── userService.js           # ✅ User API calls
│   │   ├── movieService.js          # ✅ Movie API calls
│   │   └── reviewService.js         # ✅ Review API calls
│   │
│   ├── context/                     # State Management
│   │   └── AuthContext.jsx          # ✅ Authentication state
│   │
│   ├── hooks/                       # Custom Hooks
│   │   ├── useAuth.js               # ✅ Auth hook
│   │   ├── useMovies.js             # ✅ Movies hook
│   │   ├── useReviews.js            # ✅ Reviews hook
│   │   └── useForm.js               # ✅ Form handling hook
│   │
│   ├── utils/                       # Utility Functions
│   │   ├── validators.js            # ✅ Form validators
│   │   ├── formatters.js            # ✅ Date/number formatters
│   │   ├── constants.js             # ✅ App constants
│   │   └── helpers.js               # ✅ Helper functions
│   │
│   ├── routes/                      # Routing
│   │   ├── AppRoutes.jsx            # ✅ Route definitions
│   │   └── routePaths.js            # ✅ Route path constants
│   │
│   ├── styles/                      # Styling
│   │   ├── global.css               # ✅ Global styles
│   │   ├── variables.css            # ✅ CSS variables
│   │   └── themes/
│   │       ├── light.css            # ✅ Light theme
│   │       └── dark.css             # ✅ Dark theme
│   │
│   └── config/                      # Configuration
│       ├── apiConfig.js             # ✅ API endpoints
│       └── appConfig.js             # ✅ App settings
│
├── .env.example                     # Environment template
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

## Legend

- ✅ **Implemented** - Fully functional and ready to use
- 🚧 **Placeholder** - Template created, needs implementation by team

## Team Responsibilities

### Already Completed ✅
- Authentication backend (register, login, JWT)
- Login & Register UI pages
- Auth context and protected routes
- Basic layout (Navbar, Footer)
- Home page with hero and movie sections

### To Be Implemented by Team 🚧
- Movie listing, details, and add movie pages
- Profile and edit profile pages
- My reviews page
- Reusable UI components (Button, Input, Card, Modal, Spinner)
- Movie and review components (grids, forms, cards)
- Admin functionality

## Notes

- All placeholder files contain basic structure and TODO comments
- Service files have complete API call templates
- Hooks and utilities are ready to use
- Import paths have been updated to match new structure
- `contexts/` renamed to `context/`
- `layout/` components moved to `common/`
- Page files renamed with `Page` suffix (e.g., `LoginPage.jsx`)
- Entry point changed from `main.jsx` to `index.js`
