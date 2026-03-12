# Git Branch Structure - Frontend Repository

## Overview
This document outlines the branching strategy for the Movie Review Frontend repository to ensure organized development across all team members.

---

## Main Branches

### `main`
- **Purpose**: Production-ready code
- **Protection**: Protected branch, requires PR approval
- **Deployment**: Auto-deploys to production (if CI/CD configured)

### `develop`
- **Purpose**: Integration branch for all features
- **Protection**: Protected branch, requires PR approval
- **Workflow**: All feature branches merge here first

---

## Feature Branch Naming Convention

```
feature/<feature-name>
bugfix/<bug-name>
hotfix/<hotfix-name>
```

---

## Person 1: Authentication & Profile UI Features

### Foundation Setup Branches

#### 1. Project Setup & Configuration
```bash
git checkout develop
git pull origin develop
git checkout -b feature/project-setup
```
**Tasks:**
- Initialize React project (Vite/CRA)
- Configure Tailwind CSS / Material-UI
- Set up React Router
- Configure ESLint and Prettier
- Create folder structure
- Add .env.example

#### 2. Axios Configuration & Interceptor
```bash
git checkout develop
git pull origin develop
git checkout -b feature/axios-interceptor
```
**Tasks:**
- Create Axios instance in `src/services/api.js`
- Configure base URL from environment
- Implement request interceptor (add JWT token)
- Implement response interceptor (handle 401 errors)
- Create token manager utility (`src/utils/tokenManager.js`)

### Authentication Context & Services

#### 3. Auth Context Setup
```bash
git checkout develop
git pull origin develop
git checkout -b feature/auth-context
```
**Tasks:**
- Create AuthContext in `src/context/AuthContext.jsx`
- Create AuthProvider component
- Implement login state management
- Create useAuth custom hook in `src/hooks/useAuth.js`
- Add user state persistence (localStorage)

#### 4. Auth Service Layer
```bash
git checkout develop
git pull origin develop
git checkout -b feature/auth-service
```
**Tasks:**
- Create `src/services/authService.js`
- Implement loginUser function
- Implement registerUser function
- Implement forgotPassword function
- Implement resetPassword function
- Implement logoutUser function

#### 5. User Service Layer
```bash
git checkout develop
git pull origin develop
git checkout -b feature/user-service
```
**Tasks:**
- Create `src/services/userService.js`
- Implement getProfile function
- Implement updateProfile function
- Implement uploadProfileImage function

### Authentication UI Components

#### 6. Login Form Component
```bash
git checkout develop
git pull origin develop
git checkout -b feature/auth-login-form
```
**Tasks:**
- Create `src/components/auth/LoginForm.jsx`
- Add email and password inputs
- Implement form validation
- Add loading and error states
- Connect to auth service
- Add "Remember me" functionality

#### 7. Login Page
```bash
git checkout develop
git pull origin develop
git checkout -b feature/auth-login-page
```
**Tasks:**
- Create `src/pages/auth/LoginPage.jsx`
- Integrate LoginForm component
- Add navigation to register page
- Add "Forgot Password" link
- Style the page
- Add redirect after successful login

#### 8. Register Form Component
```bash
git checkout develop
git pull origin develop
git checkout -b feature/auth-register-form
```
**Tasks:**
- Create `src/components/auth/RegisterForm.jsx`
- Add username, email, password, confirm password inputs
- Implement form validation
- Add password strength indicator
- Add loading and error states
- Connect to auth service

#### 9. Register Page
```bash
git checkout develop
git pull origin develop
git checkout -b feature/auth-register-page
```
**Tasks:**
- Create `src/pages/auth/RegisterPage.jsx`
- Integrate RegisterForm component
- Add navigation to login page
- Style the page
- Add redirect after successful registration

#### 10. Forgot Password Form
```bash
git checkout develop
git pull origin develop
git checkout -b feature/auth-forgot-password-form
```
**Tasks:**
- Create `src/components/auth/ForgotPasswordForm.jsx`
- Add email input
- Implement form validation
- Add loading and error states
- Connect to auth service
- Show success message

#### 11. Forgot Password Page
```bash
git checkout develop
git pull origin develop
git checkout -b feature/auth-forgot-password-page
```
**Tasks:**
- Create `src/pages/auth/ForgotPasswordPage.jsx`
- Integrate ForgotPasswordForm
- Add navigation back to login
- Style the page

#### 12. Reset Password Form
```bash
git checkout develop
git pull origin develop
git checkout -b feature/auth-reset-password-form
```
**Tasks:**
- Create `src/components/auth/ResetPasswordForm.jsx`
- Add new password and confirm password inputs
- Implement form validation
- Extract token from URL
- Connect to auth service

### Profile UI Components

#### 13. Profile Page Layout
```bash
git checkout develop
git pull origin develop
git checkout -b feature/profile-page
```
**Tasks:**
- Create `src/pages/profile/ProfilePage.jsx`
- Create profile layout structure
- Add profile header section
- Integrate profile components
- Add loading and error states

#### 14. Profile Card Component
```bash
git checkout develop
git pull origin develop
git checkout -b feature/profile-card
```
**Tasks:**
- Create `src/components/profile/ProfileCard.jsx`
- Display user information (name, email, bio)
- Display profile image
- Add "Edit Profile" button
- Style the card

#### 15. Profile Edit Form
```bash
git checkout develop
git pull origin develop
git checkout -b feature/profile-edit-form
```
**Tasks:**
- Create `src/components/profile/ProfileEdit.jsx`
- Add editable fields (full_name, bio, email)
- Implement form validation
- Add save and cancel buttons
- Connect to user service
- Show success/error messages

#### 16. Profile Image Upload Component
```bash
git checkout develop
git pull origin develop
git checkout -b feature/profile-image-upload
```
**Tasks:**
- Create `src/components/profile/ProfileImageUpload.jsx`
- Add file input for image selection
- Implement image preview
- Convert image to base64
- Add image size validation (max 5MB)
- Connect to user service
- Update profile image on success

### Routing & Protection

#### 17. Private Route Component
```bash
git checkout develop
git pull origin develop
git checkout -b feature/private-route
```
**Tasks:**
- Create `src/routes/PrivateRoute.jsx`
- Check authentication status
- Redirect to login if not authenticated
- Allow access if authenticated

#### 18. Route Configuration
```bash
git checkout develop
git pull origin develop
git checkout -b feature/route-config
```
**Tasks:**
- Create `src/routes/AppRoutes.jsx`
- Define all application routes
- Protect authenticated routes
- Set up route guards
- Configure nested routes

### Common Components

#### 19. Common Input Components
```bash
git checkout develop
git pull origin develop
git checkout -b feature/common-inputs
```
**Tasks:**
- Create `src/components/common/Input.jsx`
- Create `src/components/common/Button.jsx`
- Create `src/components/common/Modal.jsx`
- Add prop validation
- Add styling variants

#### 20. Navbar Component
```bash
git checkout develop
git pull origin develop
git checkout -b feature/navbar
```
**Tasks:**
- Create `src/components/common/Navbar.jsx`
- Add navigation links
- Add profile dropdown menu
- Add logout functionality
- Show/hide based on auth status

---

## Person 2: Movie Management UI (Admin)

```bash
# Admin dashboard
feature/admin-dashboard-ui

# Movie form component (add/edit)
feature/admin-movie-form

# Movie create page
feature/admin-movie-create-page

# Movie edit page
feature/admin-movie-edit-page

# Movie delete confirmation
feature/admin-movie-delete-ui

# Movie list (admin view)
feature/admin-movie-list

# Movie image upload component
feature/admin-movie-image-upload

# Admin route guard
feature/admin-route-guard
```

---

## Person 3: Movie Viewing UI

```bash
# Movie card component
feature/movie-card-component

# Movie list/table component
feature/movie-list-table

# Movie list page
feature/movie-list-page

# Movie detail page
feature/movie-detail-page

# Pagination component
feature/movie-pagination

# Movie search component
feature/movie-search

# Movie filter component
feature/movie-filter

# Movie sort component
feature/movie-sort

# Movie service layer
feature/movie-service
```

---

## Person 4: Reviews UI

```bash
# Review form component
feature/review-form

# Review card component
feature/review-card

# Review list component
feature/review-list

# Rating stars component
feature/review-rating-stars

# Review edit functionality
feature/review-edit

# Review delete functionality
feature/review-delete

# Review service layer
feature/review-service
```

---

## Branch Workflow

### 1. Creating a Feature Branch
```bash
# Update develop branch
git checkout develop
git pull origin develop

# Create new feature branch
git checkout -b feature/your-feature-name

# Verify you're on the correct branch
git branch
```

### 2. Working on Your Feature
```bash
# Make changes to files
# ...

# Stage changes
git add .

# Commit with descriptive message
git commit -m "feat: implement login form component"

# Push to remote
git push origin feature/your-feature-name
```

### 3. Creating a Pull Request
1. Go to GitHub repository
2. Click "Pull Requests" → "New Pull Request"
3. Base: `develop` ← Compare: `feature/your-feature-name`
4. Fill in PR template:
   - **Title**: Clear description of changes
   - **Description**: What was implemented, screenshots if UI changes
   - **Testing**: How to test the changes
   - **Related Issues**: Link any related issues
5. Request review from team members
6. Wait for approval

### 4. After PR Approval
```bash
# Merge to develop (done via GitHub UI)

# Delete local branch
git checkout develop
git branch -d feature/your-feature-name

# Delete remote branch (optional)
git push origin --delete feature/your-feature-name

# Update local develop
git pull origin develop
```

### 5. Handling Merge Conflicts
```bash
# Update your feature branch with latest develop
git checkout feature/your-feature-name
git fetch origin
git merge origin/develop

# Resolve conflicts in your editor
# ...

# After resolving
git add .
git commit -m "fix: resolve merge conflicts with develop"
git push origin feature/your-feature-name
```

---

## Commit Message Guidelines

### Format
```
<type>: <subject>

<body (optional)>

<footer (optional)>
```

### Types
- **feat**: New feature
- **fix**: Bug fix
- **style**: UI/styling changes
- **refactor**: Code restructuring
- **docs**: Documentation changes
- **test**: Adding or updating tests
- **chore**: Maintenance tasks

### Examples
```bash
# Good commit messages
git commit -m "feat: add login form component"
git commit -m "fix: resolve profile image upload bug"
git commit -m "style: update navbar responsive design"
git commit -m "refactor: simplify auth context logic"
git commit -m "test: add tests for login form"

# Bad commit messages (avoid these)
git commit -m "update"
git commit -m "fix"
git commit -m "changes"
```

---

## Person 1 - Development Workflow Example

### Week 1: Foundation & Auth Setup
```bash
# Day 1: Setup
feature/project-setup
feature/axios-interceptor

# Day 2-3: Context & Services
feature/auth-context
feature/auth-service
feature/user-service

# Day 4-5: Login & Register
feature/auth-login-form
feature/auth-login-page
feature/auth-register-form
feature/auth-register-page
```

### Week 2: Password Reset & Profile
```bash
# Day 1-2: Password Reset
feature/auth-forgot-password-form
feature/auth-forgot-password-page
feature/auth-reset-password-form

# Day 3-5: Profile Management
feature/profile-page
feature/profile-card
feature/profile-edit-form
feature/profile-image-upload
```

### Week 3: Polish & Common Components
```bash
# Day 1-2: Routing
feature/private-route
feature/route-config

# Day 3-5: Common Components
feature/common-inputs
feature/navbar
```

---

## Component Dependencies

### Dependency Order (Person 1)
```
1. Project Setup
2. Axios Interceptor
3. Auth Context
4. Auth Service & User Service
5. Login/Register Forms
6. Login/Register Pages
7. Profile Components
8. Common Components
9. Routing
```

---

## Testing Checklist

Before creating a PR, ensure:
- [ ] Component renders without errors
- [ ] All props are validated
- [ ] Forms submit correctly
- [ ] Error handling works
- [ ] Loading states display
- [ ] Responsive design works
- [ ] No console errors
- [ ] Code is formatted (Prettier)
- [ ] No ESLint warnings

---

## Quick Reference Commands

```bash
# Check current branch
git branch

# Switch to existing branch
git checkout branch-name

# Create and switch to new branch
git checkout -b feature/new-feature

# Update current branch with remote changes
git pull origin branch-name

# View status of changes
git status

# View commit history
git log --oneline

# Discard local changes
git checkout -- filename
git reset --hard  # Discard all changes (careful!)

# Stash changes temporarily
git stash
git stash pop  # Restore stashed changes

# Run development server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

---

## Best Practices

### Git Practices
1. **Always work on feature branches**, never on `main` or `develop`
2. **Keep branches focused** - one feature per branch
3. **Pull latest develop** before creating new branches
4. **Commit frequently** with meaningful messages
5. **Push regularly** to backup your work
6. **Keep PRs small** - easier to review (max 400 lines changed)
7. **Update your branch** regularly with develop

### React Best Practices
1. **Use functional components** with hooks
2. **Extract reusable logic** into custom hooks
3. **Keep components small** (< 200 lines)
4. **Use PropTypes** or TypeScript
5. **Handle loading and error states**
6. **Avoid prop drilling** - use Context
7. **Memoize expensive operations**
8. **Clean up effects** (useEffect cleanup)

### UI/UX Best Practices
1. **Responsive design** - mobile-first
2. **Loading indicators** for async operations
3. **Error messages** that are user-friendly
4. **Form validation** with clear feedback
5. **Accessibility** - semantic HTML, ARIA labels
6. **Consistent styling** - use design system
7. **Performance** - lazy loading, code splitting

---

## Troubleshooting

### Problem: "npm install fails"
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Problem: "Module not found" error
```bash
# Check import paths are correct
# Ensure file extensions match (.js, .jsx)
# Restart development server
```

### Problem: Committed to wrong branch
```bash
# Stash your changes
git stash

# Switch to correct branch
git checkout -b feature/correct-branch

# Apply stashed changes
git stash pop
```

### Problem: Need to undo last commit
```bash
# Keep changes, undo commit
git reset --soft HEAD~1

# Discard changes and commit
git reset --hard HEAD~1
```

### Problem: CORS errors during development
```bash
# Check .env has correct API URL
# Ensure backend is running
# Verify backend CORS settings include frontend URL
```

---

## Screenshots for PRs

When creating PRs with UI changes, include:
1. **Before/After screenshots** (if updating existing UI)
2. **Desktop and mobile views**
3. **Different states** (loading, error, success)
4. **Form validation** examples

Example PR description:
```markdown
## Screenshots

### Desktop View
![Login Page Desktop](screenshot-url)

### Mobile View
![Login Page Mobile](screenshot-url)

### Form Validation
![Form Errors](screenshot-url)

### Loading State
![Loading](screenshot-url)
```

---

## Support

For questions about branching strategy:
- Check this document first
- Ask in team chat
- Consult with team lead
- Review existing PRs for examples

**Remember**: Clean code and clear commits make everyone's life easier! 🚀
