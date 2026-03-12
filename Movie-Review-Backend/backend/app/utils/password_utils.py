"""
Password Utilities
------------------
This module handles secure password hashing and verification using bcrypt.

🔐 Why bcrypt?
- Industry-standard for password hashing
- Automatically includes salt (random data added to password)
- Adjustable work factor (computational cost)
- Slow by design (prevents brute-force attacks)

🔑 Key Concepts:

1. Hashing vs Encryption:
   - Hashing: One-way (cannot reverse)
   - Encryption: Two-way (can decrypt)
   - Passwords should ALWAYS be hashed, never encrypted

2. Salt:
   - Random data added to password before hashing
   - Prevents rainbow table attacks
   - Each password gets unique salt
   - bcrypt handles this automatically

3. Work Factor (rounds):
   - How many iterations of hashing
   - More rounds = slower = more secure
   - We use 12 (recommended balance)
   - Takes ~0.3 seconds to hash (intentionally slow!)

4. Hash Format:
   - Example: $2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LeOx3mAQ
   - Parts: $2b$ (algorithm) $12$ (rounds) $salt$hash
"""

from passlib.context import CryptContext


# Create password context with bcrypt
# This object handles all password hashing operations
pwd_context = CryptContext(
    schemes=["bcrypt"],      # Use bcrypt algorithm
    deprecated="auto"        # Auto-handle deprecated schemes
)


def hash_password(password: str) -> str:
    """
    Hash a plain text password using bcrypt
    
    What this does:
    1. Takes plain password (e.g., "MyPassword123")
    2. Generates random salt
    3. Combines password + salt
    4. Hashes 12 times (work factor = 12)
    5. Returns hash string
    
    Args:
        password (str): Plain text password from user
        
    Returns:
        str: Bcrypt hashed password (60 characters)
        
    Example:
        >>> hash_password("SecurePass123")
        '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LeOx3mAQ'
        
    Security Notes:
    - Same password produces DIFFERENT hashes each time (due to salt)
    - Hash is safe to store in database
    - Cannot reverse engineer original password from hash
    
    Time Complexity:
    - ~0.3 seconds (intentionally slow to prevent brute force)
    """
    # Truncate password to 72 bytes (bcrypt limitation)
    password = password.encode('utf-8')[:72].decode('utf-8', errors='ignore')
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verify a plain password against a hashed password
    
    What this does:
    1. Takes plain password from login attempt
    2. Takes stored hash from database
    3. Extracts salt from stored hash
    4. Hashes plain password with same salt
    5. Compares result with stored hash
    6. Returns True if match, False otherwise
    
    Args:
        plain_password (str): Password user entered (e.g., from login form)
        hashed_password (str): Stored hash from database
        
    Returns:
        bool: True if password matches, False otherwise
        
    Example:
        >>> stored_hash = "$2b$12$LQv3c1yqBWVHxkd0LHAkCO..."
        >>> verify_password("SecurePass123", stored_hash)
        True
        >>> verify_password("WrongPassword", stored_hash)
        False
        
    Security Notes:
    - Takes same time regardless of correct/incorrect (prevents timing attacks)
    - Never reveals why password failed
    - Safe to call millions of times
    
    Usage in Login:
        user = db.find_user(email)
        if verify_password(login_password, user.password):
            # Password correct, generate JWT token
        else:
            # Password wrong, reject login
    """
    # Truncate password to 72 bytes (bcrypt limitation)
    plain_password = plain_password.encode('utf-8')[:72].decode('utf-8', errors='ignore')
    return pwd_context.verify(plain_password, hashed_password)


def get_password_hash_info(hashed_password: str) -> dict:
    """
    Get information about a password hash (for debugging/admin)
    
    NOT used in production, but useful for understanding hashes
    
    Args:
        hashed_password (str): A bcrypt hash
        
    Returns:
        dict: Information about the hash
    """
    try:
        # Parse the hash to get algorithm and rounds
        parts = hashed_password.split('$')
        return {
            "algorithm": f"${parts[1]}$" if len(parts) > 1 else "unknown",
            "rounds": int(parts[2]) if len(parts) > 2 else 0,
            "total_length": len(hashed_password)
        }
    except Exception:
        return {"error": "Invalid hash format"}
