# Git Repository Setup Script - Backend

This script helps you set up the Movie Review Backend repository with the proper branch structure.

## Prerequisites
- Git installed on your system
- GitHub account with access to the repository
- Backend code ready to push

## Setup Instructions

### 1. Navigate to Backend Folder
```bash
cd Movie-Review-Backend
```

### 2. Initialize Git (if not already done)
```bash
git init
```

### 3. Create .gitignore File
Create a `.gitignore` file with the following content:

```
# Python
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
build/
develop-eggs/
dist/
downloads/
eggs/
.eggs/
lib/
lib64/
parts/
sdist/
var/
wheels/
*.egg-info/
.installed.cfg
*.egg

# Virtual Environment
venv/
env/
ENV/
.venv

# Environment Variables
.env
.env.local
.env.*.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Testing
.pytest_cache/
.coverage
htmlcov/
.tox/

# Logs
*.log

# Database
*.db
*.sqlite3

# Uploads
uploads/
```

### 4. Add Remote Repository
```bash
git remote add origin https://github.com/Aditya-Takawale/Movie-Review-Backend.git
```

### 5. Create Initial Commit on Main
```bash
git add .
git commit -m "chore: initial project setup with README and structure"
git branch -M main
git push -u origin main
```

### 6. Create Develop Branch
```bash
git checkout -b develop
git push -u origin develop
```

### 7. Set Develop as Default Branch (Optional)
Go to GitHub repository settings:
1. Settings → Branches
2. Change default branch to `develop`
3. Click "Update"

### 8. Create Feature Branches for Person 1

```bash
# User Schema
git checkout develop
git checkout -b feature/user-schema
git push -u origin feature/user-schema

# Password Hashing
git checkout develop
git checkout -b feature/password-hashing
git push -u origin feature/password-hashing

# JWT Handler
git checkout develop
git checkout -b feature/jwt-handler
git push -u origin feature/jwt-handler

# User Registration
git checkout develop
git checkout -b feature/auth-register
git push -u origin feature/auth-register

# User Login
git checkout develop
git checkout -b feature/auth-login
git push -u origin feature/auth-login

# Forgot Password
git checkout develop
git checkout -b feature/auth-forgot-password
git push -u origin feature/auth-forgot-password

# Reset Password
git checkout develop
git checkout -b feature/auth-reset-password
git push -u origin feature/auth-reset-password

# Get Profile
git checkout develop
git checkout -b feature/user-profile-get
git push -u origin feature/user-profile-get

# Update Profile
git checkout develop
git checkout -b feature/user-profile-update
git push -u origin feature/user-profile-update

# Profile Image Base64
git checkout develop
git checkout -b feature/profile-image-base64
git push -u origin feature/profile-image-base64

# Auth Middleware
git checkout develop
git checkout -b feature/auth-middleware
git push -u origin feature/auth-middleware
```

### 9. Return to Develop Branch
```bash
git checkout develop
```

## Quick Setup Script (Copy-Paste)

```bash
# Initialize and push main branch
git init
git remote add origin https://github.com/Aditya-Takawale/Movie-Review-Backend.git
git add .
git commit -m "chore: initial project setup with README and structure"
git branch -M main
git push -u origin main

# Create and push develop branch
git checkout -b develop
git push -u origin develop

# Create all Person 1 feature branches
branches=("feature/user-schema" "feature/password-hashing" "feature/jwt-handler" "feature/auth-register" "feature/auth-login" "feature/auth-forgot-password" "feature/auth-reset-password" "feature/user-profile-get" "feature/user-profile-update" "feature/profile-image-base64" "feature/auth-middleware")

for branch in "${branches[@]}"
do
    git checkout develop
    git checkout -b $branch
    git push -u origin $branch
done

# Return to develop
git checkout develop
```

## Verification

Check all branches were created:
```bash
git branch -a
```

You should see:
- `main`
- `develop`
- All feature branches listed above

## Next Steps

1. Set up branch protection rules on GitHub
2. Start working on features one by one
3. Create pull requests when features are complete
4. Get code reviews from teammates
5. Merge to develop after approval

## Notes

- Always create new branches from `develop`, not `main`
- Keep `main` for production-ready code only
- Work on one feature branch at a time
- Delete branches after merging to keep repo clean

---

**Ready to code! 🚀**
