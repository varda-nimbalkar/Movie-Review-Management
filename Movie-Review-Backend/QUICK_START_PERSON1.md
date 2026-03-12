# Quick Start Guide - Person 1 (Authentication & Profile)

## 🎯 Your Responsibilities

### Backend Work
- User Registration
- User Login
- JWT Token Management
- Forgot/Reset Password
- User Profile Management
- Profile Image Upload (Base64)

### Frontend Work
- Login/Register Pages
- Profile UI
- HTTP Interceptor for JWT
- Auth Context & State Management

---

## 📂 Files Created for You

### Backend Repository Files
1. **README.md** - Complete backend documentation
2. **GIT_BRANCH_GUIDE.md** - Detailed branching strategy
3. **SETUP_GIT.md** - Git setup script

### Frontend Repository Files
1. **README.md** - Complete frontend documentation
2. **GIT_BRANCH_GUIDE.md** - Detailed branching strategy
3. **SETUP_GIT.md** - Git setup script

### Collaboration Guide
- **COLLABORATION_GUIDE.md** - How to work with both repos together

---

## 🚀 Quick Setup (First Time)

### Step 1: Create Workspace Folder
```bash
mkdir Movie-Review-Workspace
cd Movie-Review-Workspace
```

### Step 2: Clone Both Repositories
```bash
# Clone backend
git clone https://github.com/Aditya-Takawale/Movie-Review-Backend.git

# Clone frontend
git clone https://github.com/Aditya-Takawale/Movie-Review-Frontend.git
```

### Step 3: Setup Backend
```bash
cd Movie-Review-Backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate

# Install dependencies (when available)
pip install -r requirements.txt

# Copy these files to the repo root:
# - backend/README.md
# - backend/GIT_BRANCH_GUIDE.md
# - backend/SETUP_GIT.md
```

### Step 4: Setup Frontend
```bash
cd ../Movie-Review-Frontend

# Install dependencies (when available)
npm install

# Copy these files to the repo root:
# - frontend/README.md
# - frontend/GIT_BRANCH_GUIDE.md
# - frontend/SETUP_GIT.md
```

### Step 5: Initialize Git Branches
Follow the **SETUP_GIT.md** file in each repository to create all branches.

---

## 💻 Daily Development Workflow

### Open Two Terminals

**Terminal 1 - Backend:**
```bash
cd Movie-Review-Backend
venv\Scripts\activate
uvicorn app.main:app --reload
# Runs on http://localhost:8000
```

**Terminal 2 - Frontend:**
```bash
cd Movie-Review-Frontend
npm run dev
# Runs on http://localhost:5173
```

### Working on a Feature

1. **Backend Feature:**
```bash
cd Movie-Review-Backend
git checkout develop
git pull origin develop
git checkout -b feature/auth-register
# Code your feature
git add .
git commit -m "feat: implement user registration"
git push origin feature/auth-register
# Create Pull Request on GitHub
```

2. **Frontend Feature:**
```bash
cd Movie-Review-Frontend
git checkout develop
git pull origin develop
git checkout -b feature/auth-login-page
# Code your feature
git add .
git commit -m "feat: implement login page"
git push origin feature/auth-login-page
# Create Pull Request on GitHub
```

---

## 📋 Your Feature Branches

### Backend Branches (Person 1)
1. `feature/user-schema` - User database model
2. `feature/password-hashing` - Password utilities
3. `feature/jwt-handler` - JWT token utilities
4. `feature/auth-register` - Registration endpoint
5. `feature/auth-login` - Login endpoint
6. `feature/auth-forgot-password` - Forgot password endpoint
7. `feature/auth-reset-password` - Reset password endpoint
8. `feature/user-profile-get` - Get profile endpoint
9. `feature/user-profile-update` - Update profile endpoint
10. `feature/profile-image-base64` - Profile image upload
11. `feature/auth-middleware` - JWT middleware

### Frontend Branches (Person 1)
1. `feature/project-setup` - Initial setup
2. `feature/axios-interceptor` - HTTP interceptor
3. `feature/auth-context` - Auth state management
4. `feature/auth-service` - Auth API calls
5. `feature/user-service` - User API calls
6. `feature/auth-login-form` - Login form component
7. `feature/auth-login-page` - Login page
8. `feature/auth-register-form` - Register form component
9. `feature/auth-register-page` - Register page
10. `feature/auth-forgot-password-form` - Forgot password form
11. `feature/auth-forgot-password-page` - Forgot password page
12. `feature/auth-reset-password-form` - Reset password form
13. `feature/profile-page` - Profile page
14. `feature/profile-card` - Profile display component
15. `feature/profile-edit-form` - Profile edit component
16. `feature/profile-image-upload` - Image upload component
17. `feature/private-route` - Protected route component
18. `feature/route-config` - App routing
19. `feature/common-inputs` - Reusable input components
20. `feature/navbar` - Navigation bar

---

## 🎓 Development Order (Recommended)

### Week 1: Backend Foundation
1. User schema
2. Password hashing utility
3. JWT handler
4. Registration endpoint
5. Login endpoint
6. Auth middleware

### Week 2: Backend Advanced
1. Forgot password endpoint
2. Reset password endpoint
3. Get profile endpoint
4. Update profile endpoint
5. Profile image upload

### Week 3: Frontend Foundation
1. Project setup
2. Axios interceptor
3. Auth context
4. Auth service
5. User service

### Week 4: Frontend UI
1. Login form & page
2. Register form & page
3. Forgot/Reset password pages
4. Profile page & components
5. Private routes & navigation

---

## 🧪 Testing Your Work

### Backend Testing
```bash
# Visit Swagger UI
http://localhost:8000/docs

# Test with curl
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"Test123!"}'
```

### Frontend Testing
```bash
# Open browser
http://localhost:5173

# Check console for errors (F12)
# Test login/register forms
# Verify API calls in Network tab
```

---

## 📚 Important Files to Read

1. **COLLABORATION_GUIDE.md** - Complete workflow guide
2. **Backend README.md** - Backend documentation
3. **Frontend README.md** - Frontend documentation
4. **Backend GIT_BRANCH_GUIDE.md** - Backend branching
5. **Frontend GIT_BRANCH_GUIDE.md** - Frontend branching

---

## 🤝 Team Collaboration

### Your Dependencies
- **None initially** - You're building the foundation!
- **Later**: Others will use your JWT middleware and AuthContext

### Coordinate With
- **Person 2**: Share JWT middleware for admin routes
- **Person 3 & 4**: Share AuthContext for protected features

### Communication
1. Notify team when JWT middleware is ready
2. Share AuthContext usage documentation
3. Coordinate API contract (request/response format)

---

## ✅ Quick Checklist

### Before Starting
- [ ] Clone both repositories
- [ ] Set up MongoDB (local or Atlas)
- [ ] Install Python dependencies (backend)
- [ ] Install Node dependencies (frontend)
- [ ] Create `.env` files in both repos
- [ ] Initialize git branches

### During Development
- [ ] Always work on feature branches
- [ ] Test locally before pushing
- [ ] Commit frequently with clear messages
- [ ] Push regularly to backup work
- [ ] Create PRs for code review

### Integration
- [ ] Backend running on :8000
- [ ] Frontend running on :5173
- [ ] CORS configured correctly
- [ ] JWT tokens working
- [ ] Test end-to-end flow

---

## 🆘 Need Help?

### Resources
- **Backend README**: Complete API documentation
- **Frontend README**: Component examples
- **Collaboration Guide**: Integration instructions
- **Git Guides**: Branching strategies

### Getting Stuck?
1. Check the relevant README file
2. Review the collaboration guide
3. Ask teammates in group chat
4. Check existing code examples

---

## 🎯 Success Criteria

### Backend Complete When:
- ✅ All auth endpoints working
- ✅ JWT tokens generating/verifying
- ✅ Profile CRUD working
- ✅ Image upload (base64) working
- ✅ Tests passing
- ✅ Documentation updated

### Frontend Complete When:
- ✅ Login/Register pages working
- ✅ Profile page functional
- ✅ JWT interceptor adding tokens
- ✅ Protected routes working
- ✅ Form validation working
- ✅ Responsive design implemented

---

## 📞 Next Steps

1. **Read COLLABORATION_GUIDE.md thoroughly**
2. **Follow SETUP_GIT.md to initialize repositories**
3. **Start with backend foundation (Week 1 tasks)**
4. **Test each feature before moving on**
5. **Communicate with team regularly**

---

**You've got this! 🚀 Happy Coding!**
