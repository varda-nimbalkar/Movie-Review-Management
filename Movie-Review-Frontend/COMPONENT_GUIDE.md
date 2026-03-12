# 🎨 Component Library - CineReview

## Usage Guide for Team Members

### 🔐 Authentication Components

#### `<ProtectedRoute>`
Wraps routes that require authentication.

```jsx
import ProtectedRoute from '../components/auth/ProtectedRoute';

<Route path="/movies" element={
  <ProtectedRoute>
    <MoviesPage />
  </ProtectedRoute>
} />

// For admin-only routes
<Route path="/admin" element={
  <ProtectedRoute requireAdmin={true}>
    <AdminDashboard />
  </ProtectedRoute>
} />
```

### 🎬 Movie Components

#### `<Hero movie={movieData} />`
Netflix-style hero banner for featured movies.

```jsx
import Hero from '../components/movies/Hero';

const movieData = {
  title: "Movie Title",
  description: "Movie description...",
  rating: 4.8,
  year: 2023,
  runtime: "120 min",
  genres: ["Action", "Drama"],
  backdrop: "image-url.jpg"
};

<Hero movie={movieData} />
```

#### `<MovieCard movie={movieData} size="medium" />`
Individual movie card with hover effects.

```jsx
import MovieCard from '../components/movies/MovieCard';

const movie = {
  id: 1,
  title: "Movie Title",
  rating: 4.5,
  year: 2023,
  poster: "poster-url.jpg"
};

<MovieCard movie={movie} size="small" />  // 32x48
<MovieCard movie={movie} size="medium" /> // 40x60 (default)
<MovieCard movie={movie} size="large" />  // 48x72
```

#### `<CategoryRow title="Trending" movies={moviesArray} size="medium" />`
Horizontal scrolling row of movies.

```jsx
import CategoryRow from '../components/movies/CategoryRow';

const movies = [
  { id: 1, title: "Movie 1", ... },
  { id: 2, title: "Movie 2", ... },
];

<CategoryRow 
  title="🔥 Trending Now" 
  movies={movies} 
  size="medium" 
/>
```

#### `<GenreCard genre={genreData} />`
Clickable genre card for filtering.

```jsx
import GenreCard from '../components/movies/GenreCard';

const genre = {
  id: 1,
  name: "Action",
  slug: "action",
  image: "genre-image.jpg"
};

<GenreCard genre={genre} />
```

### 🧭 Layout Components

#### `<Navbar />`
Main navigation - already included in App.jsx

```jsx
import Navbar from '../components/layout/Navbar';

// Features:
// - Auto-scroll detection (glassmorphism on scroll)
// - Search overlay
// - Mobile menu
// - User profile dropdown
// - Admin badge for admins
```

#### `<Footer />`
Footer with links - already included in App.jsx

```jsx
import Footer from '../components/layout/Footer';
```

### 🎯 Auth Context (State Management)

#### `useAuth()` Hook
Access authentication state and methods.

```jsx
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { 
    user,              // Current user object
    token,             // JWT token
    loading,           // Loading state
    login,             // Login function(userData, token)
    logout,            // Logout function
    isAuthenticated,   // Returns boolean
    isAdmin            // Returns boolean
  } = useAuth();

  return (
    <div>
      {isAuthenticated() ? (
        <p>Welcome, {user.username}!</p>
      ) : (
        <p>Please log in</p>
      )}
    </div>
  );
}
```

## 🎨 Tailwind Utility Classes

### Glass Effect
```jsx
<div className="glass">
  // Semi-transparent with blur
</div>

<div className="glass glass-hover">
  // With hover effect
</div>

<div className="card-glass">
  // Complete card with padding
</div>
```

### Buttons
```jsx
<button className="btn-primary">
  Primary Action
</button>

<button className="btn-secondary">
  Secondary Action
</button>
```

### Inputs
```jsx
<input className="input-dark" placeholder="Enter text..." />
```

### Gradients
```jsx
<div className="bg-gradient-orange">
  // Orange gradient background
</div>

<div className="bg-gradient-gold">
  // Gold gradient background
</div>

<div className="bg-gradient-hero">
  // Hero section gradient overlay
</div>
```

### Animations
```jsx
<div className="animate-fade-in">Fades in</div>
<div className="animate-scale-in">Scales in</div>
<div className="animate-slide-in">Slides in</div>
<div className="animate-float">Floats up/down</div>
```

### Shadows
```jsx
<div className="shadow-glass">Glass shadow</div>
<div className="shadow-glass-lg">Large glass shadow</div>
<div className="shadow-glow">Orange glow</div>
<div className="shadow-glow-gold">Gold glow</div>
```

## 🎨 Color Palette

```jsx
// Primary (Orange)
text-primary-500      // Main orange
text-primary-400      // Lighter
bg-primary-500        // Background
border-primary-500    // Border

// Gold (Ratings)
text-gold-500         // Gold text
bg-gold-500           // Gold background
fill-gold-500         // Gold icon fill

// Dark Theme
bg-dark-500           // Main background (#0F0F0F)
bg-dark-400           // Slightly lighter (#141414)
bg-gray-850           // Card background (#1F1F1F)
text-gray-300         // Body text
text-gray-400         // Muted text
border-gray-700       // Borders
```

## 📦 Mock Data Format

### Movie Object
```javascript
{
  id: 1,
  title: "Movie Title",
  description: "Full description...",
  rating: 4.8,           // Float 0-5
  year: 2023,            // Integer
  runtime: "120 min",    // String
  genres: ["Action"],    // Array
  poster: "url",         // String (image URL)
  backdrop: "url"        // String (wide image URL)
}
```

### Genre Object
```javascript
{
  id: 1,
  name: "Action",
  slug: "action",
  image: "url"
}
```

### User Object
```javascript
{
  id: "user-id",
  username: "johndoe",
  email: "john@example.com",
  full_name: "John Doe",
  profile_image: null,
  is_active: true,
  is_admin: false,
  created_at: "2026-01-28T...",
  updated_at: null
}
```

## 🚀 Quick Component Creation

### Creating a New Page
```jsx
import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const MyPage = () => {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="pt-20 min-h-screen bg-dark-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-white mb-6">
          Page Title
        </h1>
        {/* Your content */}
      </div>
    </div>
  );
};

export default MyPage;
```

### Creating a New Card Component
```jsx
import React, { useState } from 'react';

const MyCard = ({ data }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="glass glass-hover rounded-2xl p-6"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <h3 className="text-white font-bold">{data.title}</h3>
      <p className="text-gray-400 mt-2">{data.description}</p>
    </div>
  );
};

export default MyCard;
```

## 🎯 Icons (Lucide React)

All available icons from `lucide-react`:

```jsx
import { 
  Film, Star, User, Heart, Play, Info,
  Search, Bell, LogOut, Shield, Menu, X,
  Mail, Lock, UserPlus, AlertCircle, Loader2,
  CheckCircle, TrendingUp, Clock, Calendar,
  ChevronLeft, ChevronRight, FileText,
  Github, Twitter, Instagram
} from 'lucide-react';

<Star className="h-5 w-5 text-gold-500 fill-gold-500" />
```

## 📱 Responsive Design

```jsx
// Mobile first approach
<div className="
  text-sm          // mobile
  md:text-base     // tablet
  lg:text-lg       // desktop
">
```

## 🎨 Common Patterns

### Loading State
```jsx
{isLoading ? (
  <div className="flex items-center justify-center py-12">
    <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
  </div>
) : (
  <Content />
)}
```

### Error State
```jsx
{error && (
  <div className="bg-primary-500/10 border border-primary-500/50 rounded-xl p-4">
    <div className="flex items-start">
      <AlertCircle className="h-5 w-5 text-primary-400" />
      <p className="ml-3 text-sm text-primary-300">{error}</p>
    </div>
  </div>
)}
```

### Empty State
```jsx
<div className="text-center py-12">
  <p className="text-gray-400">No movies found</p>
</div>
```

## 🔗 Helpful Links

- **Tailwind Docs**: https://tailwindcss.com/docs
- **React Router**: https://reactrouter.com
- **Lucide Icons**: https://lucide.dev
- **Backend API**: http://localhost:8000/docs

---

**Happy Coding! 🚀**
