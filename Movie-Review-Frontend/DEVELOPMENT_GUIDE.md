# Frontend Development Guide 🚀

## Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## 🔑 Key Concepts

### 1. Authentication Flow

**Login Process:**
```javascript
// In Login.jsx
const result = await login({ email, password });
// AuthContext handles token storage
// User is redirected to home page
```

**Protected Routes:**
```javascript
// Routes that require authentication
<Route element={<ProtectedRoute />}>
  <Route path="profile" element={<Profile />} />
</Route>
```

**Admin Routes:**
```javascript
// Routes that require admin role
<Route element={<AdminRoute />}>
  <Route path="admin" element={<AdminDashboard />} />
</Route>
```

### 2. API Service Layer

All API calls go through service files in `src/services/`:

**Example - Fetching Movies:**
```javascript
import { movieService } from '../services/movieService';

// In your component
const movies = await movieService.getMovies();
```

**Example - Creating a Review:**
```javascript
import { reviewService } from '../services/reviewService';

const review = await reviewService.createReview(movieId, {
  rating: 5,
  comment: 'Great movie!'
});
```

### 3. State Management with Context

**Using Auth Context:**
```javascript
import { useAuth } from '../contexts/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();
  
  if (isAuthenticated) {
    return <div>Welcome, {user.username}!</div>;
  }
}
```

## 📝 Common Development Tasks

### Adding a New Page

1. Create page component in `src/pages/`
```javascript
// src/pages/MyNewPage.jsx
const MyNewPage = () => {
  return <div>My New Page</div>;
};

export default MyNewPage;
```

2. Add route in `App.jsx`:
```javascript
<Route path="my-new-page" element={<MyNewPage />} />
```

### Creating a New Component

```javascript
// src/components/MyComponent.jsx
const MyComponent = ({ title, onClick }) => {
  return (
    <div className="card">
      <h2>{title}</h2>
      <button onClick={onClick} className="btn btn-primary">
        Click Me
      </button>
    </div>
  );
};

export default MyComponent;
```

### Adding a New API Service

```javascript
// src/services/myService.js
import api from './api';

export const myService = {
  getData: async () => {
    const response = await api.get('/my-endpoint');
    return response.data;
  },
  
  postData: async (data) => {
    const response = await api.post('/my-endpoint', data);
    return response.data;
  },
};
```

### Form Handling with React Hook Form + Zod

```javascript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  rating: z.number().min(1).max(5),
});

function MyForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('title')} />
      {errors.title && <p>{errors.title.message}</p>}
      
      <button type="submit">Submit</button>
    </form>
  );
}
```

## 🎨 Tailwind CSS Guidelines

### Common Utility Classes

```javascript
// Buttons
className="btn btn-primary"              // Primary button
className="btn btn-secondary"            // Secondary button

// Inputs
className="input"                        // Standard input

// Cards
className="card"                         // Card container

// Layout
className="flex items-center justify-between"  // Flexbox
className="grid grid-cols-3 gap-4"            // Grid layout

// Spacing
className="p-4"          // Padding
className="mt-6 mb-4"    // Margin top/bottom
className="space-y-4"    // Vertical spacing between children

// Colors
className="text-primary-600"    // Primary color text
className="bg-gray-50"          // Background color
```

### Responsive Design

```javascript
// Mobile-first approach
className="text-sm md:text-base lg:text-lg"
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
className="hidden md:block"  // Hide on mobile, show on desktop
```

## 🔧 Working with Backend API

### API Base URL Configuration

Update `.env`:
```env
VITE_API_BASE_URL=http://localhost:8000/api
```

### Testing API Endpoints

Use the browser console or API testing tools:

```javascript
// In browser console
const response = await fetch('http://localhost:8000/api/movies');
const data = await response.json();
console.log(data);
```

### Handling API Errors

```javascript
try {
  const movies = await movieService.getMovies();
  setMovies(movies);
} catch (error) {
  console.error('Error:', error);
  // Show user-friendly error message
  setError(error.response?.data?.detail || 'Something went wrong');
}
```

## 🐛 Debugging Tips

### React DevTools

1. Install React DevTools extension
2. Inspect component props and state
3. Check component hierarchy

### Console Logging

```javascript
// Log component renders
useEffect(() => {
  console.log('Component mounted');
  return () => console.log('Component unmounted');
}, []);

// Log state changes
useEffect(() => {
  console.log('Movies updated:', movies);
}, [movies]);
```

### Network Tab

1. Open browser DevTools (F12)
2. Go to Network tab
3. Filter by XHR/Fetch
4. Check API requests/responses

## 📚 Best Practices

### 1. Component Organization

- Keep components small and focused
- Use meaningful component names
- Extract reusable logic into custom hooks
- Separate container and presentational components

### 2. State Management

- Keep state as local as possible
- Use Context for global state (auth, theme)
- Lift state up when needed by multiple components

### 3. Error Handling

- Always handle API errors
- Show user-friendly error messages
- Implement loading states
- Add fallback UI for error states

### 4. Performance

- Use React.memo for expensive components
- Implement pagination for large lists
- Lazy load routes and components
- Optimize images and assets

### 5. Code Style

- Use consistent naming conventions
- Add comments for complex logic
- Keep functions small and focused
- Follow ESLint rules

## 🔒 Security Best Practices

1. **Never store sensitive data in localStorage** (except JWT tokens)
2. **Validate all user input** with Zod/Yup
3. **Use HTTPS** in production
4. **Implement proper CORS** on backend
5. **Sanitize user-generated content** before rendering

## 🚀 Deployment Checklist

- [ ] Update environment variables
- [ ] Build project: `npm run build`
- [ ] Test production build locally: `npm run preview`
- [ ] Check for console errors
- [ ] Verify all API endpoints work
- [ ] Test authentication flow
- [ ] Check responsive design
- [ ] Optimize images
- [ ] Enable HTTPS
- [ ] Configure proper CORS

## 📞 Getting Help

1. Check existing documentation
2. Search for similar issues in code
3. Use browser DevTools
4. Ask team members
5. Check React/Vite documentation

## 🎯 Team Workflow

### Daily Workflow

1. Pull latest changes: `git pull origin master`
2. Create/switch to feature branch
3. Make changes and test locally
4. Commit with meaningful messages
5. Push to remote branch
6. Create pull request
7. Request review from team

### Code Review Guidelines

- Review within 24 hours
- Check for bugs and edge cases
- Verify code follows style guide
- Test locally before approving
- Provide constructive feedback

---

**Happy Coding! 🎉**

For more details, see:
- [README.md](README.md)
- [COLLABORATION_GUIDE.md](COLLABORATION_GUIDE.md)
- [GIT_BRANCH_GUIDE.md](GIT_BRANCH_GUIDE.md)
