# Git Branch Structure - Frontend Repository

## Overview
This document outlines the branching strategy for the **Movie Review Frontend** repository (React). Backend code is maintained in a separate repository.

**Repository**: `Movie-Review-Frontend`  
**Tech Stack**: React + Vite + Tailwind CSS  
**Team Members**: 4 people working on frontend UI/UX development

---

## Main Branches

### `main`
- **Purpose**: Production-ready frontend code
- **Protection**: Protected branch, requires PR approval
- **Deployment**: Auto-deploys frontend to production (Vercel/Netlify)
- **Contains**: Stable React application code only

### `develop`
- **Purpose**: Integration branch for all frontend features
- **Protection**: Protected branch, requires PR approval
- **Workflow**: All frontend feature branches merge here first
- **Testing**: UI/integration tests run before merging to main

---

## Feature Branch Naming Convention

**Frontend-Only Branches with Person Identifier:**
```
feature/p<number>-<feature-name>
bugfix/p<number>-<bug-name>
hotfix/p<number>-<hotfix-name>
test/p<number>-<test-name>
```

**Person Assignments:**
- **p1** = Person 1 (Authentication Pages + Profile UI)
- **p2** = Person 2 (Admin Movie Management UI)
- **p3** = Person 3 (Movie Browsing + Detail Pages)
- **p4** = Person 4 (Reviews UI)

**Examples:**
- `feature/p1-login-page`
- `feature/p1-profile-ui`
- `feature/p2-admin-dashboard`
- `feature/p2-movie-form`
- `feature/p3-movie-list`
- `feature/p4-review-form`
- `bugfix/p1-auth-redirect`
- `test/p3-movie-display`

---

## Person 1: Authentication & Profile Features

### Authentication Pages

#### 1. Login Page
```bash
git checkout develop
git pull origin develop
git checkout -b feature/p1-login-page
```
**Tasks:**
- Create login form component
- Implement form validation with React Hook Form + Yup
- Add email/password inputs
- Handle login API call with Axios
- Store JWT token in localStorage/cookies
- Redirect to dashboard on success
- Display error messages

#### 2. Registration Page
```bash
git checkout develop
git pull origin develop
git checkout -b feature/p1-register-page
```
**Tasks:**
- Create registration form component
- Add fields: email, password, confirm password, full name
- Implement client-side validation
- Handle registration API call
- Auto-login after successful registration
- Redirect to dashboard
- Display validation errors

#### 3. Forgot Password Page
```bash
git checkout develop
git pull origin develop
git checkout -b feature/p1-forgot-password
```
**Tasks:**
- Create forgot password form
- Email input with validation
- Send forgot password request to API
- Show success message
- Link to login page

### HTTP Interceptor & Auth Utilities

#### 4. Axios Interceptor Setup
```bash
git checkout develop
git pull origin develop
git checkout -b feature/p1-axios-interceptor
```
**Tasks:**
- Create Axios instance
- Add request interceptor to attach JWT token
- Add response interceptor for 401 errors
- Implement auto-logout on token expiration

#### 5. Auth Context Provider
```bash
git checkout develop
git pull origin develop
git checkout -b feature/p1-auth-context
```
**Tasks:**
- Create AuthContext
- Store user data and authentication state
- Implement login, logout, register functions
- Provide auth state to entire app

#### 6. Protected Route Component
```bash
git checkout develop
git pull origin develop
git checkout -b feature/p1-protected-routes
```
**Tasks:**
- Create ProtectedRoute wrapper component
- Check authentication status
- Redirect to login if not authenticated

### User Profile Features

#### 7. Profile Page UI
```bash
git checkout develop
git pull origin develop
git checkout -b feature/p1-profile-page
```
**Tasks:**
- Create profile page layout
- Display user information
- Show profile image
- Fetch user data from API

#### 8. Edit Profile Form
```bash
git checkout develop
git pull origin develop
git checkout -b feature/p1-edit-profile
```
**Tasks:**
- Create edit profile form
- Allow editing: full name, bio, email
- Submit update to API
- Show success message

#### 9. Profile Image Upload
```bash
git checkout develop
git pull origin develop
git checkout -b feature/p1-profile-image-upload
```
**Tasks:**
- Create image upload component
- Image preview before upload
- Upload to API
- Update profile image display

#### 10. Navigation Header
```bash
git checkout develop
git pull origin develop
git checkout -b feature/p1-navbar
```
**Tasks:**
- Create navigation bar component
- Add logo and navigation links
- Show user profile dropdown
- Add logout button
- Make responsive for mobile

---

## Person 2: Movie Management (Admin) Features

```bash
# Admin Dashboard Layout
feature/p2-admin-dashboard

# Add Movie Form
feature/p2-add-movie-form

# Edit Movie Form
feature/p2-edit-movie-form

# Delete Movie Confirmation
feature/p2-delete-movie-modal

# Movie Image Upload UI
feature/p2-movie-image-upload

# Admin Movie List Table
feature/p2-admin-movie-list
```

---

## Person 3: Movie Viewing Features

```bash
# Movie List/Grid Page
feature/p3-movie-list-page

# Movie Card Component
feature/p3-movie-card

# Movie Detail Page
feature/p3-movie-detail-page

# Movie Search Component
feature/p3-movie-search

# Movie Filter Component
feature/p3-movie-filter

# Movie Pagination Component
feature/p3-movie-pagination
```

---

## Person 4: Reviews System Features

```bash
# Review Form Component
feature/p4-review-form

# Review List Component
feature/p4-review-list

# Review Card Component
feature/p4-review-card

# Edit Review Modal
feature/p4-edit-review

# Delete Review Confirmation
feature/p4-delete-review

# Star Rating Component
feature/p4-star-rating
```

---

## Quick Reference Commands

```bash
# Create new feature branch
git checkout -b feature/p<number>-<feature-name>

# Push to remote
git push origin feature/p<number>-<feature-name>

# Update branch
git pull origin develop

# View status
git status
```

---

## Best Practices

1. **Always work on feature branches**, never directly on `main` or `develop`
2. **Keep branches focused** - one feature/component per branch
3. **Pull latest develop** before creating new branches
4. **Commit frequently** with meaningful messages
5. **Add screenshots** to PRs for UI changes
6. **Test responsive design** on different screen sizes

---

## Integration with Backend

### API Base URL
```javascript
// .env.local
VITE_API_URL=http://localhost:8000
```

**Remember**: When in doubt, ask! ??
