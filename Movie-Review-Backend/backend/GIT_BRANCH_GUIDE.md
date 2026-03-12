# Git Branch Structure - Backend Repository

## Overview
This document outlines the branching strategy for the Movie Review Backend repository to ensure organized development across all team members.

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

## Person 1: Authentication & Profile Features

### User Authentication Branches

#### 1. User Schema & Database Setup
```bash
git checkout develop
git pull origin develop
git checkout -b feature/user-schema
```
**Tasks:**
- Create User model in `app/models/user.py`
- Define Pydantic schemas for user validation
- Add user collection indexes in MongoDB

#### 2. Password Hashing Utility
```bash
git checkout develop
git pull origin develop
git checkout -b feature/password-hashing
```
**Tasks:**
- Implement password hashing with bcrypt in `app/utils/password_handler.py`
- Add password validation utilities
- Create password strength checker

#### 3. JWT Token Handler
```bash
git checkout develop
git pull origin develop
git checkout -b feature/jwt-handler
```
**Tasks:**
- Create JWT token generation in `app/utils/jwt_handler.py`
- Implement token verification
- Add token refresh logic
- Configure token expiration

#### 4. User Registration
```bash
git checkout develop
git pull origin develop
git checkout -b feature/auth-register
```
**Tasks:**
- Create registration endpoint in `app/routes/auth.py`
- Implement email validation
- Add duplicate user check
- Hash password before storage
- Return JWT token on successful registration

#### 5. User Login
```bash
git checkout develop
git pull origin develop
git checkout -b feature/auth-login
```
**Tasks:**
- Create login endpoint in `app/routes/auth.py`
- Verify email and password
- Generate and return JWT token
- Add login attempt tracking

#### 6. Forgot Password
```bash
git checkout develop
git pull origin develop
git checkout -b feature/auth-forgot-password
```
**Tasks:**
- Create forgot password endpoint
- Generate password reset token
- Implement email sending in `app/utils/email_handler.py`
- Store reset token in database with expiration

#### 7. Reset Password
```bash
git checkout develop
git pull origin develop
git checkout -b feature/auth-reset-password
```
**Tasks:**
- Create reset password endpoint
- Verify reset token
- Update password with new hash
- Invalidate reset token after use

### User Profile Branches

#### 8. Get User Profile
```bash
git checkout develop
git pull origin develop
git checkout -b feature/user-profile-get
```
**Tasks:**
- Create GET profile endpoint in `app/routes/user.py`
- Implement JWT middleware protection
- Return user data (exclude password)

#### 9. Update User Profile
```bash
git checkout develop
git pull origin develop
git checkout -b feature/user-profile-update
```
**Tasks:**
- Create PUT profile endpoint
- Allow updating: full_name, bio, email (with verification)
- Validate input data
- Return updated profile

#### 10. Profile Image Upload (Base64)
```bash
git checkout develop
git pull origin develop
git checkout -b feature/profile-image-base64
```
**Tasks:**
- Create profile image upload endpoint
- Validate base64 image data
- Implement image size limits
- Store base64 in user document
- Return updated profile with image

#### 11. Authentication Middleware
```bash
git checkout develop
git pull origin develop
git checkout -b feature/auth-middleware
```
**Tasks:**
- Create JWT verification middleware in `app/middleware/auth_middleware.py`
- Extract and verify token from headers
- Attach user info to request
- Handle token expiration errors

---

## Person 2: Movie Management Features

```bash
# Movie schema
feature/movie-schema

# Create movie (Admin only)
feature/movie-create

# Update movie (Admin only)
feature/movie-update

# Delete movie (Admin only)
feature/movie-delete

# Movie image upload (file path storage)
feature/movie-image-upload

# Admin middleware
feature/admin-middleware
```

---

## Person 3: Movie Viewing Features

```bash
# Get all movies with pagination
feature/movie-list-pagination

# Get single movie by ID
feature/movie-detail

# Movie search functionality
feature/movie-search

# Movie filtering (by genre, year, etc.)
feature/movie-filter

# Movie sorting
feature/movie-sort
```

---

## Person 4: Review System Features

```bash
# Review schema
feature/review-schema

# Create review
feature/review-create

# Update review
feature/review-update

# Delete review
feature/review-delete

# Get reviews for a movie
feature/review-list-by-movie

# Get reviews by user
feature/review-list-by-user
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
git commit -m "feat: implement user registration endpoint"

# Push to remote
git push origin feature/your-feature-name
```

### 3. Creating a Pull Request
1. Go to GitHub repository
2. Click "Pull Requests" → "New Pull Request"
3. Base: `develop` ← Compare: `feature/your-feature-name`
4. Fill in PR template:
   - **Title**: Clear description of changes
   - **Description**: What was implemented, why, any notes
   - **Related Issues**: Link any related issues
5. Request review from team members
6. Wait for approval

### 4. After PR Approval
```bash
# Merge to develop (done via GitHub UI)

# Delete local branch
git checkout develop
git branch -d feature/your-feature-name

# Delete remote branch (optional, can be done via GitHub)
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
- **docs**: Documentation changes
- **style**: Code formatting (no logic change)
- **refactor**: Code restructuring
- **test**: Adding or updating tests
- **chore**: Maintenance tasks

### Examples
```bash
# Good commit messages
git commit -m "feat: add user registration endpoint"
git commit -m "fix: resolve JWT token expiration issue"
git commit -m "docs: update API documentation for auth endpoints"
git commit -m "refactor: simplify password hashing logic"
git commit -m "test: add unit tests for login endpoint"

# Bad commit messages (avoid these)
git commit -m "update"
git commit -m "fix bug"
git commit -m "changes"
```

---

## Person 1 - Development Workflow Example

### Week 1: Foundation
```bash
# Day 1-2: Setup
feature/user-schema
feature/password-hashing
feature/jwt-handler

# Day 3-4: Core Auth
feature/auth-register
feature/auth-login

# Day 5: Middleware
feature/auth-middleware
```

### Week 2: Advanced Features
```bash
# Day 1-2: Password Reset
feature/auth-forgot-password
feature/auth-reset-password

# Day 3-4: Profile Management
feature/user-profile-get
feature/user-profile-update

# Day 5: Profile Image
feature/profile-image-base64
```

---

## Branch Protection Rules (Recommended)

### For `main` branch:
- ✅ Require pull request reviews (at least 1)
- ✅ Require status checks to pass
- ✅ Require branches to be up to date
- ✅ Include administrators
- ❌ Allow force pushes

### For `develop` branch:
- ✅ Require pull request reviews (at least 1)
- ✅ Require status checks to pass
- ❌ Allow force pushes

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
```

---

## Best Practices

1. **Always work on feature branches**, never directly on `main` or `develop`
2. **Keep branches focused** - one feature per branch
3. **Pull latest develop** before creating new branches
4. **Commit frequently** with meaningful messages
5. **Push regularly** to backup your work
6. **Keep PRs small** - easier to review
7. **Test locally** before pushing
8. **Update your branch** regularly with develop to avoid conflicts
9. **Delete merged branches** to keep repository clean
10. **Communicate** with team about dependencies

---

## Troubleshooting

### Problem: "Your branch is behind origin/develop"
```bash
git pull origin develop
```

### Problem: Committed to wrong branch
```bash
# Create correct branch
git checkout -b feature/correct-branch

# Switch back and reset
git checkout wrong-branch
git reset --hard HEAD~1
```

### Problem: Need to undo last commit
```bash
# Keep changes, undo commit
git reset --soft HEAD~1

# Discard changes and commit
git reset --hard HEAD~1
```

---

## Support

For questions about branching strategy:
- Check this document first
- Ask in team chat
- Consult with team lead

**Remember**: When in doubt, ask! Better to clarify than to mess up the repository. 🚀
