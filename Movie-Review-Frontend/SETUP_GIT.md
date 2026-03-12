# Git Repository Setup Script - Frontend

This script helps you set up the Movie Review Frontend repository with the proper branch structure.

## Prerequisites
- Git installed on your system
- GitHub account with access to the repository
- Frontend code ready to push

## Setup Instructions

### 1. Navigate to Frontend Folder
```bash
cd Movie-Review-Frontend
```

### 2. Initialize Git (if not already done)
```bash
git init
```

### 3. Create .gitignore File
Create a `.gitignore` file with the following content:

```
# Dependencies
node_modules/
/.pnp
.pnp.js

# Testing
/coverage

# Production
/build
/dist

# Misc
.DS_Store
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

# Editor
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Vite
.vite/

# Optional npm cache directory
.npm

# Optional eslint cache
.eslintcache

# Optional stylelint cache
.stylelintcache
```

### 4. Add Remote Repository
```bash
git remote add origin https://github.com/Aditya-Takawale/Movie-Review-Frontend.git
```

### 5. Create Initial Commit on Main
```bash
git add .
git commit -m "chore: initial React project setup with Vite"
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
# Project Setup
git checkout develop
git checkout -b feature/project-setup
git push -u origin feature/project-setup

# Axios Interceptor
git checkout develop
git checkout -b feature/axios-interceptor
git push -u origin feature/axios-interceptor

# Auth Context
git checkout develop
git checkout -b feature/auth-context
git push -u origin feature/auth-context

# Auth Service
git checkout develop
git checkout -b feature/auth-service
git push -u origin feature/auth-service

# User Service
git checkout develop
git checkout -b feature/user-service
git push -u origin feature/user-service

# Login Form
git checkout develop
git checkout -b feature/auth-login-form
git push -u origin feature/auth-login-form

# Login Page
git checkout develop
git checkout -b feature/auth-login-page
git push -u origin feature/auth-login-page

# Register Form
git checkout develop
git checkout -b feature/auth-register-form
git push -u origin feature/auth-register-form

# Register Page
git checkout develop
git checkout -b feature/auth-register-page
git push -u origin feature/auth-register-page

# Forgot Password Form
git checkout develop
git checkout -b feature/auth-forgot-password-form
git push -u origin feature/auth-forgot-password-form

# Forgot Password Page
git checkout develop
git checkout -b feature/auth-forgot-password-page
git push -u origin feature/auth-forgot-password-page

# Reset Password Form
git checkout develop
git checkout -b feature/auth-reset-password-form
git push -u origin feature/auth-reset-password-form

# Profile Page
git checkout develop
git checkout -b feature/profile-page
git push -u origin feature/profile-page

# Profile Card
git checkout develop
git checkout -b feature/profile-card
git push -u origin feature/profile-card

# Profile Edit Form
git checkout develop
git checkout -b feature/profile-edit-form
git push -u origin feature/profile-edit-form

# Profile Image Upload
git checkout develop
git checkout -b feature/profile-image-upload
git push -u origin feature/profile-image-upload

# Private Route
git checkout develop
git checkout -b feature/private-route
git push -u origin feature/private-route

# Route Config
git checkout develop
git checkout -b feature/route-config
git push -u origin feature/route-config

# Common Inputs
git checkout develop
git checkout -b feature/common-inputs
git push -u origin feature/common-inputs

# Navbar
git checkout develop
git checkout -b feature/navbar
git push -u origin feature/navbar
```

### 9. Return to Develop Branch
```bash
git checkout develop
```

## Quick Setup Script (Copy-Paste) - PowerShell

```powershell
# Initialize and push main branch
git init
git remote add origin https://github.com/Aditya-Takawale/Movie-Review-Frontend.git
git add .
git commit -m "chore: initial React project setup with Vite"
git branch -M main
git push -u origin main

# Create and push develop branch
git checkout -b develop
git push -u origin develop

# Create all Person 1 feature branches
$branches = @(
    "feature/project-setup",
    "feature/axios-interceptor",
    "feature/auth-context",
    "feature/auth-service",
    "feature/user-service",
    "feature/auth-login-form",
    "feature/auth-login-page",
    "feature/auth-register-form",
    "feature/auth-register-page",
    "feature/auth-forgot-password-form",
    "feature/auth-forgot-password-page",
    "feature/auth-reset-password-form",
    "feature/profile-page",
    "feature/profile-card",
    "feature/profile-edit-form",
    "feature/profile-image-upload",
    "feature/private-route",
    "feature/route-config",
    "feature/common-inputs",
    "feature/navbar"
)

foreach ($branch in $branches) {
    git checkout develop
    git checkout -b $branch
    git push -u origin $branch
}

# Return to develop
git checkout develop
```

## Quick Setup Script (Copy-Paste) - Bash (Linux/Mac)

```bash
# Initialize and push main branch
git init
git remote add origin https://github.com/Aditya-Takawale/Movie-Review-Frontend.git
git add .
git commit -m "chore: initial React project setup with Vite"
git branch -M main
git push -u origin main

# Create and push develop branch
git checkout -b develop
git push -u origin develop

# Create all Person 1 feature branches
branches=(
    "feature/project-setup"
    "feature/axios-interceptor"
    "feature/auth-context"
    "feature/auth-service"
    "feature/user-service"
    "feature/auth-login-form"
    "feature/auth-login-page"
    "feature/auth-register-form"
    "feature/auth-register-page"
    "feature/auth-forgot-password-form"
    "feature/auth-forgot-password-page"
    "feature/auth-reset-password-form"
    "feature/profile-page"
    "feature/profile-card"
    "feature/profile-edit-form"
    "feature/profile-image-upload"
    "feature/private-route"
    "feature/route-config"
    "feature/common-inputs"
    "feature/navbar"
)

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
2. Install dependencies (`npm install`)
3. Start working on features one by one
4. Create pull requests when features are complete
5. Get code reviews from teammates
6. Merge to develop after approval

## Notes

- Always create new branches from `develop`, not `main`
- Keep `main` for production-ready code only
- Work on one feature branch at a time
- Delete branches after merging to keep repo clean
- Run `npm install` after cloning
- Test locally before pushing

---

**Ready to code! 🚀**
