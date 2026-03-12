# Collaborative Development Workflow Guide
## Working with Backend and Frontend Repositories

This guide explains how to set up, develop, and integrate the Movie Review Management System using two separate repositories.

---

## 📋 Table of Contents
- [Repository Overview](#repository-overview)
- [Initial Setup](#initial-setup)
- [Daily Development Workflow](#daily-development-workflow)
- [Integration & Testing](#integration--testing)
- [Team Collaboration](#team-collaboration)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

---

## 🏗 Repository Overview

### Two-Repository Architecture

```
Movie Review Management System
│
├── Backend Repository (Movie-Review-Backend)
│   ├── FastAPI + MongoDB
│   ├── RESTful APIs
│   └── Runs on: http://localhost:8000
│
└── Frontend Repository (Movie-Review-Frontend)
    ├── React + Vite
    ├── UI Components
    └── Runs on: http://localhost:5173
```

### Repository Links
- **Backend**: https://github.com/Aditya-Takawale/Movie-Review-Backend.git
- **Frontend**: https://github.com/Aditya-Takawale/Movie-Review-Frontend.git

---

## 🚀 Initial Setup

### Step 1: Clone Both Repositories

Create a parent directory to organize both repos:

```bash
# Create a workspace folder
mkdir Movie-Review-Workspace
cd Movie-Review-Workspace

# Clone backend repository
git clone https://github.com/Aditya-Takawale/Movie-Review-Backend.git
cd Movie-Review-Backend
git checkout develop
cd ..

# Clone frontend repository
git clone https://github.com/Aditya-Takawale/Movie-Review-Frontend.git
cd Movie-Review-Frontend
git checkout develop
cd ..
```

Your folder structure should look like:
```
Movie-Review-Workspace/
├── Movie-Review-Backend/
│   ├── app/
│   ├── tests/
│   ├── requirements.txt
│   └── README.md
│
└── Movie-Review-Frontend/
    ├── src/
    ├── public/
    ├── package.json
    └── README.md
```

### Step 2: Backend Setup

```bash
cd Movie-Review-Backend

# Create virtual environment (Windows)
python -m venv venv
venv\Scripts\activate

# For Linux/Mac
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Edit .env with your settings (MongoDB URL, JWT secret, etc.)
# Use a text editor or:
notepad .env  # Windows
nano .env     # Linux/Mac
```

**Important `.env` variables for Backend:**
```env
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=movie_review_db
SECRET_KEY=your-secret-key-change-this
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

### Step 3: Frontend Setup

```bash
cd ../Movie-Review-Frontend

# Install dependencies
npm install
# or
yarn install

# Create .env file
cp .env.example .env

# Edit .env with your settings
notepad .env  # Windows
nano .env     # Linux/Mac
```

**Important `.env` variables for Frontend:**
```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_TOKEN_KEY=movie_review_token
```

### Step 4: Database Setup

Ensure MongoDB is running:

```bash
# Windows (if installed as service)
# MongoDB should start automatically

# Linux
sudo systemctl start mongod
sudo systemctl status mongod

# Mac
brew services start mongodb-community

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URL in backend .env
```

---

## 💻 Daily Development Workflow

### Opening Your Development Environment

#### Option 1: Using Two Terminal Windows

**Terminal 1 - Backend:**
```bash
cd Movie-Review-Workspace/Movie-Review-Backend
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac

# Start backend server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd Movie-Review-Workspace/Movie-Review-Frontend

# Start frontend development server
npm run dev
# or
yarn dev
```

#### Option 2: Using VS Code (Recommended)

1. Open VS Code
2. File → Open Folder → Select `Movie-Review-Workspace`
3. Install "Multi-root Workspaces" extension (optional)
4. Open two integrated terminals (Ctrl+Shift+` or Cmd+Shift+`)
5. Run backend in Terminal 1, frontend in Terminal 2

### Working on Your Features (Person 1 Example)

#### Backend Feature Development

```bash
cd Movie-Review-Backend

# Ensure you're on develop
git checkout develop
git pull origin develop

# Create feature branch for user registration
git checkout -b feature/auth-register

# Work on your feature
# - Create user model
# - Add registration endpoint
# - Test with Postman/curl

# Test the endpoint
# Visit http://localhost:8000/docs for Swagger UI

# Commit your work
git add .
git commit -m "feat: implement user registration endpoint"
git push origin feature/auth-register

# Create Pull Request on GitHub
```

#### Frontend Feature Development

```bash
cd Movie-Review-Frontend

# Ensure you're on develop
git checkout develop
git pull origin develop

# Create feature branch for login UI
git checkout -b feature/auth-login-page

# Work on your feature
# - Create LoginForm component
# - Create LoginPage
# - Connect to backend API

# Test in browser
# Visit http://localhost:5173

# Commit your work
git add .
git commit -m "feat: implement login page UI"
git push origin feature/auth-login-page

# Create Pull Request on GitHub
```

---

## 🔗 Integration & Testing

### Testing API Integration

#### 1. Backend-First Approach

**Step 1**: Develop and test backend endpoint
```bash
# In Backend terminal
cd Movie-Review-Backend
uvicorn app.main:app --reload

# Test with curl or Postman
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"Test123!"}'
```

**Step 2**: Test with Swagger UI
- Open: `http://localhost:8000/docs`
- Try out the endpoint interactively
- Verify response format

**Step 3**: Integrate with frontend
```javascript
// In Frontend: src/services/authService.js
import api from './api';

export const registerUser = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};
```

#### 2. Full-Stack Testing Flow

**Test User Registration Flow:**

1. **Backend Running** on `http://localhost:8000`
2. **Frontend Running** on `http://localhost:5173`
3. **Open browser**: `http://localhost:5173/register`
4. **Fill registration form** and submit
5. **Check browser console** for API calls
6. **Check backend logs** for requests
7. **Verify in MongoDB** that user was created

### Using Browser DevTools

```javascript
// Open Chrome DevTools (F12)
// Network tab → See API requests
// Console tab → See any errors

// Example: Check if token is stored
localStorage.getItem('movie_review_token')

// Example: Make test API call from console
fetch('http://localhost:8000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'test@example.com',
    password: 'Test123!'
  })
})
.then(r => r.json())
.then(d => console.log(d))
```

### Testing with Postman

Create a Postman collection for the project:

```json
{
  "name": "Movie Review API",
  "requests": [
    {
      "name": "Register User",
      "method": "POST",
      "url": "http://localhost:8000/api/auth/register",
      "body": {
        "username": "testuser",
        "email": "test@example.com",
        "password": "Test123!"
      }
    },
    {
      "name": "Login",
      "method": "POST",
      "url": "http://localhost:8000/api/auth/login",
      "body": {
        "email": "test@example.com",
        "password": "Test123!"
      }
    }
  ]
}
```

---

## 👥 Team Collaboration

### Communication & Coordination

#### Person 1 (You) - Authentication & Profile

**Backend Dependencies:**
- None initially (foundation work)
- Later: Person 2 needs your JWT middleware

**Frontend Dependencies:**
- None initially
- Later: Others use your AuthContext

**Communication Points:**
1. **Share JWT token format** with team
2. **Document auth middleware** usage for Person 2
3. **Share AuthContext** usage with Person 3 & 4
4. **Coordinate on user schema** with all

#### Coordination Example

```bash
# Person 1 completes JWT middleware
# Notify team in Slack/Discord:

"✅ JWT middleware is ready!
Branch: feature/auth-middleware (Backend)
Usage:
  from app.middleware.auth_middleware import verify_jwt
  
  @router.get('/protected')
  async def protected_route(user=Depends(verify_jwt)):
      return {'user': user}

Person 2: You can now protect your admin routes
Person 3 & 4: All GET endpoints are public, POST/PUT/DELETE need auth"
```

### Code Review Process

#### Creating a Pull Request

**Backend PR Template:**
```markdown
## Description
Implemented user registration endpoint with email validation and password hashing.

## Changes
- Added User model in `app/models/user.py`
- Created registration endpoint in `app/routes/auth.py`
- Implemented password hashing utility
- Added unit tests

## Testing
- [x] Tested with Swagger UI
- [x] Tested with Postman
- [x] Verified MongoDB entry
- [x] Unit tests pass

## Related Issues
Closes #12

## Screenshots
[Swagger UI screenshot]
```

**Frontend PR Template:**
```markdown
## Description
Implemented login page with form validation and error handling.

## Changes
- Created LoginForm component
- Created LoginPage
- Integrated with auth service
- Added form validation with Yup

## Testing
- [x] Form submits correctly
- [x] Validation works
- [x] Error messages display
- [x] Redirects after login
- [x] Responsive design works

## Screenshots
### Desktop View
[Screenshot]

### Mobile View
[Screenshot]

### Validation Errors
[Screenshot]
```

### Merging Strategy

```bash
# Feature branch → develop
# After PR approval

# Backend
cd Movie-Review-Backend
git checkout develop
git pull origin develop
# Feature merged via GitHub UI

# Frontend
cd Movie-Review-Frontend
git checkout develop
git pull origin develop
# Feature merged via GitHub UI
```

---

## 🔄 Synchronization Between Repos

### API Contract Agreement

Create an API contract document that both teams follow:

**Example: Authentication API Contract**

```json
// POST /api/auth/register
{
  "request": {
    "username": "string (required, 3-20 chars)",
    "email": "string (required, valid email)",
    "password": "string (required, min 8 chars)",
    "full_name": "string (optional)"
  },
  "response_success": {
    "message": "User registered successfully",
    "user_id": "string (MongoDB ObjectId)"
  },
  "response_error": {
    "detail": "Error message"
  }
}
```

### Versioning API Changes

```bash
# If you need to change an API
# 1. Discuss with frontend person first
# 2. Create migration plan
# 3. Update documentation
# 4. Coordinate deployment

# Example: Adding a new field to user profile
# Backend: Add field, make it optional initially
# Frontend: Update UI to display new field
# Both: Deploy together
```

---

## 📦 Deployment

### Development Environment
- **Backend**: `http://localhost:8000`
- **Frontend**: `http://localhost:5173`

### Production Deployment

#### Backend Deployment Options
1. **Heroku**
2. **AWS EC2 / Elastic Beanstalk**
3. **Google Cloud Run**
4. **DigitalOcean App Platform**

#### Frontend Deployment Options
1. **Vercel** (Recommended for React/Vite)
2. **Netlify**
3. **GitHub Pages**
4. **AWS S3 + CloudFront**

#### Environment Variables for Production

**Backend (.env):**
```env
MONGODB_URL=mongodb+srv://user:pass@cluster.mongodb.net/
SECRET_KEY=production-secret-key-very-long-and-secure
ALLOWED_ORIGINS=https://your-frontend-domain.com
DEBUG=False
```

**Frontend (.env.production):**
```env
VITE_API_BASE_URL=https://your-backend-domain.com/api
VITE_TOKEN_KEY=movie_review_token
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. CORS Errors

**Symptom**: Frontend can't connect to backend
```
Access to fetch at 'http://localhost:8000/api/auth/login' from origin 
'http://localhost:5173' has been blocked by CORS policy
```

**Solution**:
```python
# Backend: app/main.py
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

#### 2. JWT Token Not Being Sent

**Symptom**: 401 Unauthorized errors

**Solution**:
```javascript
// Frontend: src/utils/axiosInterceptor.js
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('movie_review_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

#### 3. MongoDB Connection Failed

**Symptom**: Backend won't start

**Solution**:
```bash
# Check if MongoDB is running
# Windows
services.msc  # Look for MongoDB

# Linux
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod
```

#### 4. Backend Changes Not Reflecting

**Solution**:
```bash
# Ensure --reload flag is active
uvicorn app.main:app --reload

# If still not working, restart server:
# Ctrl+C to stop
# Run again
```

#### 5. Frontend Changes Not Reflecting

**Solution**:
```bash
# Hard refresh browser: Ctrl+Shift+R (or Cmd+Shift+R on Mac)

# Clear cache and restart dev server
rm -rf node_modules/.vite
npm run dev
```

---

## 📊 Progress Tracking

### Person 1 Progress Checklist

#### Week 1: Backend Foundation
- [ ] Clone backend repo
- [ ] Set up MongoDB connection
- [ ] Create User model/schema
- [ ] Implement password hashing utility
- [ ] Implement JWT utilities
- [ ] Create registration endpoint
- [ ] Create login endpoint
- [ ] Test endpoints with Swagger/Postman

#### Week 2: Backend Advanced
- [ ] Create forgot password endpoint
- [ ] Implement email sending
- [ ] Create reset password endpoint
- [ ] Create get profile endpoint
- [ ] Create update profile endpoint
- [ ] Implement profile image base64 upload
- [ ] Create auth middleware
- [ ] Write tests

#### Week 3: Frontend Foundation
- [ ] Clone frontend repo
- [ ] Set up React + Vite
- [ ] Configure Axios with interceptor
- [ ] Create AuthContext
- [ ] Create auth service layer
- [ ] Create user service layer
- [ ] Create token manager utility

#### Week 4: Frontend UI
- [ ] Build LoginForm component
- [ ] Build LoginPage
- [ ] Build RegisterForm component
- [ ] Build RegisterPage
- [ ] Build ForgotPasswordPage
- [ ] Build ProfilePage
- [ ] Build ProfileEdit component
- [ ] Build ProfileImageUpload component
- [ ] Create PrivateRoute
- [ ] Configure app routes

---

## 🎯 Best Practices Summary

### Git Workflow
1. ✅ Always work on `develop` branch
2. ✅ Create feature branches from `develop`
3. ✅ Keep commits small and focused
4. ✅ Write clear commit messages
5. ✅ Pull latest `develop` before starting work
6. ✅ Create PRs for code review
7. ✅ Delete branches after merging

### Development
1. ✅ Keep both servers running during development
2. ✅ Test backend with Swagger before frontend integration
3. ✅ Use browser DevTools for debugging
4. ✅ Check console for errors
5. ✅ Verify API responses
6. ✅ Test on different screen sizes

### Communication
1. ✅ Notify team when completing shared dependencies
2. ✅ Document API changes
3. ✅ Share reusable components
4. ✅ Ask for help when stuck
5. ✅ Review teammates' PRs

---

## 📞 Getting Help

### Resources
- **Backend Docs**: `Movie-Review-Backend/README.md`
- **Frontend Docs**: `Movie-Review-Frontend/README.md`
- **Branch Guides**: `GIT_BRANCH_GUIDE.md` in each repo
- **API Docs**: `http://localhost:8000/docs` (when backend is running)

### Team Communication
- **Quick Questions**: Team chat (Slack/Discord/WhatsApp)
- **Code Reviews**: GitHub Pull Requests
- **Bug Reports**: GitHub Issues
- **Documentation**: Update README files

---

## 🎓 Learning Resources

### FastAPI
- Official Docs: https://fastapi.tiangolo.com/
- Tutorial: https://fastapi.tiangolo.com/tutorial/

### React
- Official Docs: https://react.dev/
- Vite: https://vitejs.dev/

### MongoDB
- MongoDB University: https://university.mongodb.com/
- Docs: https://docs.mongodb.com/

### Git
- Git Handbook: https://guides.github.com/introduction/git-handbook/
- Interactive Tutorial: https://learngitbranching.js.org/

---

**Success Tips for Person 1:**
1. 🎯 Start with backend foundation (User schema, JWT, auth endpoints)
2. 🎯 Test thoroughly before moving to frontend
3. 🎯 Keep frontend and backend .env files synced
4. 🎯 Document your code for teammates
5. 🎯 Don't hesitate to ask for help!

**Happy Coding! 🚀**
