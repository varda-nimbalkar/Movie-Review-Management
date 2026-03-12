# 📚 What We Built - P1 User Schema Implementation

## ✅ Completed Task: User Model & Schemas

Branch: `feature/p1-user`  
Commit: `feat(p1): implement user model and schemas with validation`

---

## 🎯 What We Did

We created the **foundation** for the authentication system - the User Model and all related schemas.

---

## 📁 Files Created

### 1. **app/models/user.py** - User Database Model

**What it does:**
- Defines how user data is stored in MongoDB
- Specifies all user fields (username, email, password, etc.)

**Key Components:**

```python
class PyObjectId(ObjectId):
    # Makes MongoDB's ObjectId work with Pydantic
    # MongoDB uses ObjectId for unique IDs (_id field)
```

```python
class User(BaseModel):
    id: Optional[PyObjectId]      # Unique identifier (auto-generated)
    username: str                   # User's display name (3-50 chars)
    email: EmailStr                 # Email address (validated format)
    password: str                   # Hashed password (NOT plain text!)
    full_name: Optional[str]        # Real name (optional)
    profile_image: Optional[str]    # Base64 image (optional)
    is_active: bool                 # Account status (default: True)
    is_admin: bool                  # Admin privileges (default: False)
    created_at: datetime            # Registration timestamp
    updated_at: Optional[datetime]  # Last update timestamp
```

**Why these fields?**
- `id`: Every MongoDB document needs a unique identifier
- `username`: What users see (like @aditya_takawale)
- `email`: For login and communication
- `password`: Security (will be bcrypt-hashed)
- `is_active`: Can disable accounts without deleting
- `is_admin`: Person 2 needs this for movie management
- `timestamps`: Track when accounts created/modified

---

### 2. **app/schemas/user.py** - API Request/Response Schemas

**What it does:**
- Defines the structure for data coming IN (requests)
- Defines the structure for data going OUT (responses)

**Why separate from models?**
- **Security**: We don't want to expose passwords in responses
- **Flexibility**: API structure can differ from database structure
- **Validation**: Different rules for input vs output

**Schemas Created:**

#### a) UserRegister (INPUT - New user signup)
```python
{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "SecurePass123!",  # Will be hashed before storing
    "full_name": "John Doe"
}
```
- Validates: email format, username length, password strength

#### b) UserLogin (INPUT - User logging in)
```python
{
    "email": "john@example.com",
    "password": "SecurePass123!"
}
```
- Simple: just email + password

#### c) UserResponse (OUTPUT - What we send back)
```python
{
    "id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com",
    "full_name": "John Doe",
    "is_active": true,
    "is_admin": false,
    "created_at": "2024-01-27T10:30:00"
}
```
- **NO PASSWORD** - Security best practice!

#### d) UserUpdate (INPUT - Updating profile)
```python
{
    "full_name": "John Michael Doe",  # Optional
    "profile_image": "base64string"   # Optional
}
```
- All fields optional (update only what changed)

#### e) TokenResponse (OUTPUT - After successful login)
```python
{
    "access_token": "eyJhbGciOiJIUzI1NiIs...",
    "token_type": "bearer",
    "user": {UserResponse}
}
```
- JWT token for authentication
- User data for frontend state

---

### 3. **app/config/settings.py** - Application Settings

**What it does:**
- Manages all configuration (database, JWT, CORS)
- Loads settings from environment variables
- Keeps secrets out of code

**Important Settings:**

```python
# Database
MONGODB_URL = "mongodb+srv://..."    # Connection string
DATABASE_NAME = "movie_review_db"    # Which database to use

# JWT Security
JWT_SECRET_KEY = "secret-key"        # For signing tokens
ACCESS_TOKEN_EXPIRE_MINUTES = 30     # Token lifetime

# CORS (Cross-Origin)
CORS_ORIGINS = [
    "http://localhost:3000",  # React dev server
    "http://localhost:5173"   # Vite dev server
]
```

**Why environment variables?**
- ✅ Security: Passwords not in code
- ✅ Flexibility: Different settings for dev/production
- ✅ Best Practice: Industry standard

---

### 4. **app/config/database.py** - MongoDB Connection

**What it does:**
- Creates connection to MongoDB
- Provides database access to the app
- Uses Motor (async driver) for performance

**Key Functions:**

```python
Database.connect_db()    # Called when app starts
Database.close_db()      # Called when app stops
get_database()          # Used in API routes to access DB
```

**Why async (Motor)?**
- FastAPI is async (handles multiple requests at once)
- Motor allows non-blocking database operations
- Better performance under load

---

### 5. **requirements.txt** - Python Dependencies

**What it does:**
- Lists all required Python packages
- Allows easy installation with `pip install -r requirements.txt`

**Main Packages:**

| Package | Purpose |
|---------|---------|
| `fastapi` | Web framework for building APIs |
| `uvicorn` | ASGI server to run FastAPI |
| `pydantic` | Data validation with type hints |
| `motor` | Async MongoDB driver |
| `passlib` | Password hashing (bcrypt) |
| `python-jose` | JWT token creation/verification |
| `python-dotenv` | Load .env files |

---

## 🧪 Testing

Created `test_user_model.py` to verify:
- ✅ User model creates correctly
- ✅ Email validation works (rejects invalid emails)
- ✅ Password validation works (requires 8+ chars)
- ✅ Schemas format data correctly
- ✅ Response schema excludes password

**Test Results:** All passed! ✅

---

## 🔑 Key Concepts Learned

### 1. **Models vs Schemas**
- **Models**: Database structure (what we STORE)
- **Schemas**: API structure (what we SEND/RECEIVE)

### 2. **Data Validation**
- Pydantic automatically validates:
  - Email format (must have @, domain)
  - String lengths (min/max)
  - Data types (str, int, bool)
- Invalid data = automatic error response

### 3. **MongoDB ObjectId**
- MongoDB's unique identifier format
- We created `PyObjectId` to make it work with Pydantic
- Converts to string in JSON responses

### 4. **Security Best Practices**
- ✅ Never expose passwords (even hashed ones)
- ✅ Use environment variables for secrets
- ✅ Validate all input data
- ✅ Hash passwords before storing (next step!)

### 5. **Async Programming**
- Motor = async MongoDB driver
- FastAPI = async web framework
- Allows handling multiple requests simultaneously
- Better performance

---

## 📋 Next Steps (In Order)

According to the guide, you should now work on:

1. ✅ **User Schema** ← DONE!
2. ⏭️ **Password Hashing Utility** (Next)
   - Implement bcrypt password hashing
   - Create functions to hash and verify passwords
   
3. ⏭️ **JWT Token Handler**
   - Create JWT token generation
   - Implement token verification
   
4. ⏭️ **User Registration Endpoint**
   - API route to create new users
   - Hash passwords before storing
   
5. ⏭️ **User Login Endpoint**
   - Verify credentials
   - Return JWT token

---

## 🎓 Understanding Check

**Can you explain?**

1. **Why do we have both User model and UserResponse schema?**
   - Model = database structure (includes password)
   - Response = API output (NO password for security)

2. **What is Pydantic validation?**
   - Automatic checking of data types and rules
   - Rejects invalid data before it reaches our code
   - Examples: email format, password length

3. **Why use environment variables?**
   - Keep secrets out of code
   - Different settings for dev/production
   - Security best practice

4. **What is MongoDB ObjectId?**
   - Unique identifier for each document
   - Like a primary key in SQL
   - Automatically generated by MongoDB

---

## 💻 Git Status

**Branch:** `feature/p1-user`  
**Status:** Committed and ready to push

**To push to remote:**
```bash
git push origin feature/p1-user
```

---

## 📦 Project Structure So Far

```
Movie-review-backend/
├── app/
│   ├── __init__.py
│   ├── config/
│   │   ├── __init__.py
│   │   ├── database.py        # MongoDB connection
│   │   └── settings.py        # App configuration
│   ├── models/
│   │   ├── __init__.py
│   │   └── user.py            # User database model
│   └── schemas/
│       ├── __init__.py
│       └── user.py            # User API schemas
├── .env.example               # Environment template
├── requirements.txt           # Python packages
└── test_user_model.py        # Tests for user model
```

---

## ✨ Summary

You've successfully created the **foundation** of the authentication system:
- ✅ User data structure (Model)
- ✅ API request/response formats (Schemas)
- ✅ Database configuration
- ✅ Input validation
- ✅ Security setup

This is solid, production-ready code that follows best practices! 🚀

**Next:** We'll create password hashing utilities to securely handle passwords.
