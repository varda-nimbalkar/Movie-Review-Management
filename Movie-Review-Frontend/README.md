# Movie Review System - Frontend 🎬

A modern, production-ready React frontend application for the Movie Review Management System. Built with React 18, Vite, and Tailwind CSS, this application provides a complete user interface for browsing movies, writing reviews, and managing content.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Team Distribution](#team-distribution)
- [API Integration](#api-integration)
- [Development Guide](#development-guide)
- [Documentation](#documentation)

---

## ✨ Features

### **Authentication & User Management**
- ✅ User registration with validation
- ✅ Login with JWT authentication
- ✅ Protected routes (auto-redirect if not authenticated)
- ✅ Admin-only routes with role checking
- ✅ User profile with review history
- ✅ Automatic token management

### **Movie Browsing**
- ✅ Grid-based movie listing
- ✅ Search functionality (by title/genre)
- ✅ Detailed movie information pages
- ✅ Star rating display
- ✅ Responsive design

### **Review System**
- ✅ Submit reviews with 5-star ratings
- ✅ View all reviews for a movie
- ✅ User review history
- ✅ Form validation
- ✅ Interactive star rating component

### **Admin Dashboard**
- ✅ Movie CRUD operations
- ✅ Add new movies
- ✅ Edit existing movies
- ✅ Delete movies
- ✅ Table view with actions

---

## 🛠 Tech Stack

- **React** 18.3.1 - Modern UI library
- **Vite** 5.1.4 - Fast build tool and dev server
- **React Router** v6.22.0 - Client-side routing
- **Axios** 1.6.7 - HTTP client with interceptors
- **Tailwind CSS** 3.4.1 - Utility-first styling
- **React Hook Form** 7.50.1 - Form handling
- **Zod** 3.22.4 - Schema validation
- **JWT Decode** 4.0.0 - Token decoding
- **Lucide React** - Beautiful icon library

---

## � Quick Start

### Prerequisites
- Node.js 18+ and npm
- Backend API running on `http://localhost:8000` (see Movie-Review-Backend repo)
- Git

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Aditya-Takawale/Movie-Review-Frontend.git
cd Movie-Review-Frontend

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env and update VITE_API_BASE_URL if needed

# 4. Start development server
npm run dev

# App runs at http://localhost:3000
```

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## 📁 Project Structure

```
Movie-review-frontend/
├── src/
│   ├── components/              # Reusable UI components
│   │   ├── admin/              # Admin-specific components
│   │   │   └── MovieFormModal.jsx
│   │   ├── auth/               # Authentication components
│   │   │   ├── AdminRoute.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── layout/             # Layout components
│   │   │   ├── Footer.jsx
│   │   │   ├── Layout.jsx
│   │   │   └── Navbar.jsx
│   │   └── reviews/            # Review-related components
│   │       ├── ReviewForm.jsx
│   │       └── ReviewList.jsx
│   │
│   ├── contexts/               # React Context providers
│   │   └── AuthContext.jsx    # Global auth state
│   │
│   ├── pages/                  # Page components
│   │   ├── admin/
│   │   │   └── AdminDashboard.jsx
│   │   ├── auth/
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── movies/
│   │   │   ├── MovieDetail.jsx
│   │   │   └── MovieList.jsx
│   │   ├── Home.jsx
│   │   └── Profile.jsx
│   │
│   ├── services/               # API service layer
│   │   ├── api.js             # Axios instance & interceptors
│   │   ├── authService.js     # Authentication API
│   │   ├── movieService.js    # Movie CRUD API
│   │   └── reviewService.js   # Review API
│   │
│   ├── utils/                  # Utility functions
│   │   ├── constants.js       # App constants
│   │   └── helpers.js         # Helper functions
│   │
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
│
├── .env                        # Environment variables
├── .env.example                # Environment template
├── index.html                  # HTML template
├── package.json                # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
└── README.md                   # This file
```

---

## 👥 Team Distribution

All features are **complete and ready for use**!

### Person 1: Authentication & Profile ✅
**Files:** `src/pages/auth/`, `src/contexts/AuthContext.jsx`, `src/components/auth/`

- Login page with form validation
- Registration page
- Profile page with user reviews
- Protected route wrapper
- Auth service layer

### Person 2: Admin Features ✅
**Files:** `src/pages/admin/`, `src/components/admin/`

- Admin dashboard
- Movie form modal (add/edit)
- Admin route protection
- Movie management UI

### Person 3: Movie Browsing ✅
**Files:** `src/pages/movies/`, `src/services/movieService.js`

- Movie list page with search
- Movie detail page
- Movie service API integration

### Person 4: Review System ✅
**Files:** `src/components/reviews/`, `src/services/reviewService.js`

- Review submission form
- Review list display
- Star rating component
- Review service API

## 🔗 API Integration

The frontend integrates with the FastAPI backend through a clean service layer.

### API Configuration

**Environment Variable:**
```env
VITE_API_BASE_URL=http://localhost:8000/api
```

### Service Layer Architecture

#### **1. Axios Instance** (`src/services/api.js`)
- Centralized HTTP client
- Request interceptor adds JWT token
- Response interceptor handles 401 errors
- Automatic redirect to login on token expiration

#### **2. Auth Service** (`src/services/authService.js`)
```javascript
// Available methods:
- register(userData)
- login(credentials)
- logout()
- getCurrentUser()
- getProfile()
- updateProfile(userData)
```

#### **3. Movie Service** (`src/services/movieService.js`)
```javascript
// Available methods:
- getMovies(params)          // List all movies
- getMovieById(id)           // Get movie details
- createMovie(movieData)     // Admin only
- updateMovie(id, movieData) // Admin only
- deleteMovie(id)            // Admin only
- searchMovies(query)        // Search functionality
```

#### **4. Review Service** (`src/services/reviewService.js`)
```javascript
// Available methods:
- getMovieReviews(movieId)   // Get reviews for a movie
- createReview(movieId, data)// Submit a review
- updateReview(reviewId, data)// Edit your review
- deleteReview(reviewId)     // Delete your review
- getUserReviews()           // Get user's reviews
```

### API Endpoints Expected from Backend

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create new user account |
| POST | `/api/auth/login` | Authenticate and get JWT |
| GET | `/api/auth/profile` | Get user profile |
| PUT | `/api/auth/profile` | Update user profile |
| GET | `/api/movies` | List all movies |
| GET | `/api/movies/:id` | Get movie by ID |
| POST | `/api/movies` | Create movie (admin) |
| PUT | `/api/movies/:id` | Update movie (admin) |
| DELETE | `/api/movies/:id` | Delete movie (admin) |
| GET | `/api/movies/:id/reviews` | Get movie reviews |
| POST | `/api/movies/:id/reviews` | Create review |
| PUT | `/api/reviews/:id` | Update review |
| DELETE | `/api/reviews/:id` | Delete review |
| GET | `/api/reviews/my-reviews` | Get user's reviews |

---

## 💻 Development Guide

### Using the Auth Context

```jsx
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { user, login, logout, isAuthenticated, isAdmin } = useAuth();
  
  if (!isAuthenticated) {
    return <p>Please log in</p>;
  }
  
  return <div>Welcome, {user.username}!</div>;
}
```

### Making API Calls

```jsx
import { movieService } from '../services/movieService';

async function loadMovies() {
  try {
    const movies = await movieService.getMovies();
    setMovies(movies);
  } catch (error) {
    console.error('Failed to load movies:', error);
  }
}
```

### Form Validation with Zod

```jsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });
  
  return <form onSubmit={handleSubmit(onSubmit)}>...</form>;
}
```

### Tailwind CSS Utilities

```jsx
// Common classes available:
className="btn btn-primary"      // Primary button
className="btn btn-secondary"    // Secondary button
className="input"                // Standard input
className="card"                 // Card container

// Responsive design:
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
className="hidden md:block"      // Hide on mobile
```

---

## 📚 Documentation

Complete documentation is available in the following files:

| Document | Purpose |
|----------|---------|
| **[QUICK_START.md](QUICK_START.md)** | Quick reference guide and cheat sheet |
| **[DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md)** | Detailed development tips and best practices |
| **[COLLABORATION_GUIDE.md](COLLABORATION_GUIDE.md)** | Team workflow and collaboration guidelines |
| **[GIT_BRANCH_GUIDE.md](GIT_BRANCH_GUIDE.md)** | Git branching strategies |
| **[SETUP_COMPLETE.md](SETUP_COMPLETE.md)** | Complete setup summary |
| **[FOLDER_STRUCTURE.md](FOLDER_STRUCTURE.md)** | Detailed folder structure explanation |

---

## 🔧 Environment Variables

Create a `.env` file in the root directory:

```env
# Backend API URL
VITE_API_BASE_URL=http://localhost:8000/api
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_BASE_URL;
```

---

## 🎨 UI Components

### Custom Tailwind Components

Defined in `src/index.css`:

- `.btn` - Base button styles
- `.btn-primary` - Primary blue button
- `.btn-secondary` - Secondary gray button
- `.input` - Standard form input
- `.card` - Card container with shadow

### Icons

Using Lucide React for beautiful, consistent icons:

```jsx
import { User, Star, Film, LogIn, LogOut } from 'lucide-react';

<User className="h-5 w-5" />
<Star className="h-4 w-4 text-yellow-400 fill-current" />
```

---

## 🚦 Getting Started with Backend

### Running Frontend + Backend Together

**Terminal 1 - Backend:**
```bash
cd Movie-Review-Backend
# Follow backend setup instructions
uvicorn app.main:app --reload
# Runs on http://localhost:8000
```

**Terminal 2 - Frontend:**
```bash
cd Movie-Review-Frontend
npm run dev
# Runs on http://localhost:3000
```

**Proxy Configuration:**

The Vite config includes a proxy for `/api` requests:
```javascript
// vite.config.js
server: {
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://localhost:8000',
      changeOrigin: true,
    }
  }
}
```

---

## 🐛 Troubleshooting

### Common Issues

**Issue: Cannot connect to backend**
- Solution: Ensure backend is running on port 8000
- Check `.env` has correct `VITE_API_BASE_URL`
- Verify CORS is configured on backend

**Issue: Token expired errors**
- Solution: Clear localStorage and login again
- Tokens are stored in localStorage automatically

**Issue: 404 on API calls**
- Solution: Verify backend API endpoints match service layer
- Check API routes in backend documentation

**Issue: Build errors**
- Solution: Delete `node_modules` and reinstall:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```

---

## 🧪 Testing

### Test the Application

1. **Registration Flow:**
   - Go to http://localhost:3000/register
   - Create a new account
   - Verify redirect to home page

2. **Authentication:**
   - Login with your credentials
   - Check that navbar shows your username
   - Test logout functionality

3. **Movie Browsing:**
   - Navigate to Movies page
   - Test search functionality
   - Click on a movie to view details

4. **Review System:**
   - On a movie detail page, submit a review
   - Verify it appears in the review list
   - Check your profile to see your reviews

5. **Admin Features (if admin user):**
   - Navigate to /admin
   - Test adding a new movie
   - Test editing and deleting movies

---

## 🤝 Contributing

### Development Workflow

```bash
# 1. Pull latest changes
git pull origin master

# 2. Create feature branch
git checkout -b feature/your-feature-name

# 3. Make changes and test
npm run dev

# 4. Commit with meaningful message
git add .
git commit -m "feat: add your feature description"

# 5. Push to remote
git push origin feature/your-feature-name

# 6. Create pull request on GitHub
```

### Code Review

- Review pull requests within 24 hours
- Test changes locally before approving
- Provide constructive feedback
- Ensure code follows style guidelines

---

## 📄 License

This project is part of the Movie Review Management System educational project.

---

## 🎯 Project Status

✅ **Complete and Production-Ready**

- All major features implemented
- Clean, organized code structure
- Comprehensive documentation
- Ready for deployment

---

## 📞 Support

For questions or issues:
- Create an issue on GitHub
- Check documentation files
- Review DEVELOPMENT_GUIDE.md

---

**Repository:** https://github.com/Aditya-Takawale/Movie-Review-Frontend.git  
**Status:** ✅ Ready for Development  
**Last Updated:** January 28, 2026

**Happy Coding! 🚀**
