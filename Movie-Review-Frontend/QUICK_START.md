# 🎬 Movie Review Frontend - Quick Reference

## 📦 What's Included

### ✅ Complete Authentication System
- Login page with form validation
- Registration page with password confirmation
- Protected routes for authenticated users
- Admin-only routes with role checking
- JWT token management
- Auto-redirect on token expiration

### ✅ Movie Browsing Features
- Movie list page with grid layout
- Search functionality (by title/genre)
- Movie detail page with full information
- Star rating display
- Responsive cards and layouts

### ✅ Review System
- Review submission form with star rating
- Review list display
- User's review history on profile
- Form validation with Zod

### ✅ Admin Dashboard
- Movie CRUD operations
- Table view of all movies
- Add/Edit movie modal
- Delete confirmation

### ✅ UI Components
- Responsive navbar with mobile menu
- Footer with links
- Layout wrapper
- Loading spinners
- Error messages
- Form inputs with Tailwind styles

### ✅ API Integration
- Axios client with interceptors
- Auth service (login, register, profile)
- Movie service (CRUD operations)
- Review service (create, read, update, delete)
- Automatic token attachment to requests

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Create environment file
cp .env.example .env

# 3. Update .env with backend URL
# VITE_API_BASE_URL=http://localhost:8000/api

# 4. Start development server
npm run dev
```

## 📂 Key Files and Folders

```
src/
├── App.jsx                      # Main app with routing
├── main.jsx                     # Entry point
│
├── components/
│   ├── auth/
│   │   ├── ProtectedRoute.jsx   # Requires login
│   │   └── AdminRoute.jsx       # Requires admin role
│   ├── layout/
│   │   ├── Navbar.jsx           # Top navigation
│   │   ├── Footer.jsx           # Bottom footer
│   │   └── Layout.jsx           # Page wrapper
│   ├── reviews/
│   │   ├── ReviewForm.jsx       # Submit reviews
│   │   └── ReviewList.jsx       # Display reviews
│   └── admin/
│       └── MovieFormModal.jsx   # Add/Edit movies
│
├── contexts/
│   └── AuthContext.jsx          # Global auth state
│
├── pages/
│   ├── Home.jsx                 # Landing page
│   ├── Profile.jsx              # User profile
│   ├── auth/
│   │   ├── Login.jsx            # Login page
│   │   └── Register.jsx         # Signup page
│   ├── movies/
│   │   ├── MovieList.jsx        # Browse movies
│   │   └── MovieDetail.jsx      # Movie details + reviews
│   └── admin/
│       └── AdminDashboard.jsx   # Admin panel
│
├── services/
│   ├── api.js                   # Axios instance
│   ├── authService.js           # Auth API calls
│   ├── movieService.js          # Movie API calls
│   └── reviewService.js         # Review API calls
│
└── utils/
    ├── helpers.js               # Utility functions
    └── constants.js             # App constants
```

## 🎯 Team Assignments

### Person 1: Authentication & Profile ✅ COMPLETE
- [x] Login page (src/pages/auth/Login.jsx)
- [x] Register page (src/pages/auth/Register.jsx)
- [x] Profile page (src/pages/Profile.jsx)
- [x] AuthContext (src/contexts/AuthContext.jsx)
- [x] ProtectedRoute (src/components/auth/ProtectedRoute.jsx)

### Person 2: Admin Features ✅ COMPLETE
- [x] Admin dashboard (src/pages/admin/AdminDashboard.jsx)
- [x] Movie form modal (src/components/admin/MovieFormModal.jsx)
- [x] AdminRoute (src/components/auth/AdminRoute.jsx)
- [x] CRUD operations integrated

### Person 3: Movie Browsing ✅ COMPLETE
- [x] Movie list page (src/pages/movies/MovieList.jsx)
- [x] Movie detail page (src/pages/movies/MovieDetail.jsx)
- [x] Search functionality
- [x] Movie service (src/services/movieService.js)

### Person 4: Review System ✅ COMPLETE
- [x] Review form (src/components/reviews/ReviewForm.jsx)
- [x] Review list (src/components/reviews/ReviewList.jsx)
- [x] Review service (src/services/reviewService.js)
- [x] Star rating UI

## 🔗 API Endpoints Expected from Backend

### Authentication
```
POST   /api/auth/register        # Create account
POST   /api/auth/login           # Get JWT token
GET    /api/auth/profile         # Get user info
PUT    /api/auth/profile         # Update profile
```

### Movies
```
GET    /api/movies               # List all movies
GET    /api/movies/:id           # Get movie details
POST   /api/movies               # Create movie (admin)
PUT    /api/movies/:id           # Update movie (admin)
DELETE /api/movies/:id           # Delete movie (admin)
GET    /api/movies/search?q=...  # Search movies
```

### Reviews
```
GET    /api/movies/:id/reviews   # Get movie reviews
POST   /api/movies/:id/reviews   # Create review
PUT    /api/reviews/:id          # Update review
DELETE /api/reviews/:id          # Delete review
GET    /api/reviews/my-reviews   # Get user's reviews
```

## 🎨 Available Tailwind Classes

```css
/* Buttons */
.btn              /* Base button */
.btn-primary      /* Primary button (blue) */
.btn-secondary    /* Secondary button (gray) */

/* Inputs */
.input            /* Standard input field */

/* Cards */
.card             /* Card container with shadow */
```

## 🔐 Environment Variables

```env
# .env file
VITE_API_BASE_URL=http://localhost:8000/api
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_BASE_URL;
```

## 🛠️ Development Workflow

```bash
# 1. Pull latest changes
git pull origin master

# 2. Create feature branch
git checkout -b feature/my-feature

# 3. Make changes and test
npm run dev

# 4. Commit changes
git add .
git commit -m "Add feature description"

# 5. Push to remote
git push origin feature/my-feature

# 6. Create pull request on GitHub
```

## 📱 Testing Checklist

- [ ] Registration works with valid data
- [ ] Login works and redirects to home
- [ ] Protected routes redirect to login when not authenticated
- [ ] Admin routes only accessible by admins
- [ ] Movie list displays correctly
- [ ] Search filters movies
- [ ] Movie detail shows reviews
- [ ] Review form validates input
- [ ] Star rating works
- [ ] Admin can create/edit/delete movies
- [ ] Logout clears auth state
- [ ] Responsive on mobile

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev/guide/)
- [React Router](https://reactrouter.com)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Hook Form](https://react-hook-form.com)
- [Zod Validation](https://zod.dev)

## 🆘 Common Issues & Solutions

### Issue: Cannot connect to backend
**Solution:** Check that backend is running and `.env` has correct URL

### Issue: CORS errors
**Solution:** Backend needs to allow CORS from `http://localhost:3000`

### Issue: Token expired
**Solution:** Clear localStorage and login again

### Issue: Components not updating
**Solution:** Check if state is being updated correctly, use React DevTools

## 📞 Next Steps

1. **Test locally:** `npm run dev` and verify all features work
2. **Connect to backend:** Ensure backend API is running
3. **Test authentication:** Register and login
4. **Test CRUD operations:** Create, view, edit, delete movies
5. **Submit reviews:** Test review creation and display
6. **Responsive check:** Test on mobile and tablet

---

**🎉 Everything is set up and ready to go!**

For detailed guides, see:
- [README.md](README.md) - Full documentation
- [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md) - Development tips
- [COLLABORATION_GUIDE.md](COLLABORATION_GUIDE.md) - Team workflow
- [GIT_BRANCH_GUIDE.md](GIT_BRANCH_GUIDE.md) - Git strategies
