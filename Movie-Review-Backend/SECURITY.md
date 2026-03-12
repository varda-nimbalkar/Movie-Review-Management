# Security Implementation Guide

This document outlines the security measures implemented in the Movie Review Backend API.

## 🔒 Implemented Security Features

### 1. **CORS (Cross-Origin Resource Sharing)**

**Purpose:** Controls which frontend domains can access the API

**Configuration:** [app/config/settings.py](backend/app/config/settings.py)

```python
CORS_ORIGINS = [
    "http://localhost:3000",  # React dev server
    "http://localhost:5173",  # Vite dev server
]
```

**Protection:**
- Prevents unauthorized websites from accessing your API
- Only specified origins can make requests
- Credentials (cookies/auth headers) allowed only for trusted origins

**For Production:** Update `.env` with your production frontend URL
```env
CORS_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

---

### 2. **Security Headers**

Automatically added to all responses via `SecurityHeadersMiddleware`

#### **X-Content-Type-Options: nosniff**
- Prevents MIME type sniffing attacks
- Browser must respect declared content type

#### **X-Frame-Options: DENY**
- Prevents clickjacking attacks
- Your site cannot be embedded in iframes

#### **X-XSS-Protection: 1; mode=block**
- Enables browser's XSS filter
- Blocks detected cross-site scripting attacks

#### **Content-Security-Policy (CSP)**
- Controls which resources can load on your site
- Prevents XSS, data injection, and other attacks

```
default-src 'self';
script-src 'self' 'unsafe-inline';
style-src 'self' 'unsafe-inline';
img-src 'self' data: https:;
connect-src 'self' http://localhost:*;
frame-ancestors 'none';
```

#### **Referrer-Policy: strict-origin-when-cross-origin**
- Controls referrer information sent to other sites
- Protects user privacy

#### **Permissions-Policy**
- Disables unnecessary browser features
- Reduces attack surface
```
geolocation=(), microphone=(), camera=(), payment=()
```

#### **Strict-Transport-Security (HSTS)** *(Production Only)*
- Forces HTTPS for all connections
- Prevents downgrade attacks
- Active for 1 year after first visit
```
max-age=31536000; includeSubDomains; preload
```

---

### 3. **Rate Limiting**

**Implementation:** `RateLimitMiddleware`

**Default Limit:** 60 requests per minute per IP address

**Protection:**
- Prevents brute force attacks
- Stops API abuse
- Protects against DoS (Denial of Service)

**Response when exceeded:**
```json
{
  "detail": "Too many requests. Please try again later.",
  "retry_after": 60
}
```
**Status Code:** `429 Too Many Requests`

**Configuration:** Update in `.env`
```env
RATE_LIMIT_PER_MINUTE=60
```

**For Production:** Consider Redis-based rate limiting (e.g., `slowapi`)

---

### 4. **JWT Authentication**

**Current Implementation:** Tokens stored in session/local storage

**Security Measures:**
- Short-lived tokens (30 minutes)
- Tokens signed with secret key (HS256)
- Password never included in token
- Token payload includes: user ID, email, username, roles

**Token Storage:**
```javascript
// Frontend stores:
sessionStorage: {
  access_token: "eyJhbG...",  // JWT token
  user: {
    id: "...",
    username: "...",
    email: "...",
    // NO PASSWORD
  }
}
```

**Recommendations:**
- ✅ **Current:** Acceptable for learning/portfolio projects
- 🔒 **Production:** Upgrade to httpOnly cookies for enhanced security

---

### 5. **Password Security**

**Hashing:** Bcrypt with automatic salt generation

```python
# Never stored in plain text
hashed_password = hash_password("user_password")

# Verification uses constant-time comparison
is_valid = verify_password("user_input", hashed_password)
```

**Benefits:**
- Slow hashing algorithm (resistant to brute force)
- Automatic salt generation (prevents rainbow table attacks)
- Constant-time verification (prevents timing attacks)

---

### 6. **Input Validation**

**Framework:** Pydantic v2

**Validation Points:**
- Email format validation
- Password strength (implement custom validators if needed)
- Request body structure
- Field types and constraints

**Example:**
```python
class UserRegister(BaseModel):
    username: str = Field(min_length=3, max_length=50)
    email: EmailStr  # Validates email format
    password: str = Field(min_length=8)
```

---

## 🚀 HTTPS Setup (Production)

### **Why HTTPS is Critical:**
- Encrypts data in transit
- Prevents man-in-the-middle attacks
- Required for secure cookies
- Improves SEO and user trust

### **Local Development (Testing HTTPS):**

#### **Option 1: mkcert (Recommended)**
```powershell
# Install mkcert
choco install mkcert

# Create local certificate authority
mkcert -install

# Generate certificate
mkcert localhost 127.0.0.1 ::1

# Run with HTTPS
uvicorn app.main:app --ssl-keyfile localhost+2-key.pem --ssl-certfile localhost+2.pem
```

#### **Option 2: Self-signed certificate**
```powershell
# Generate self-signed cert (will show browser warning)
openssl req -x509 -newkey rsa:4096 -nodes -out cert.pem -keyout key.pem -days 365

# Run with HTTPS
uvicorn app.main:app --ssl-keyfile key.pem --ssl-certfile cert.pem
```

### **Production Deployment:**

#### **Option 1: Nginx Reverse Proxy** (Recommended)
```nginx
server {
    listen 443 ssl http2;
    server_name api.yourdomain.com;
    
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    location / {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

#### **Option 2: Cloud Platform**
- **AWS:** Use Application Load Balancer + Certificate Manager
- **Azure:** Use Application Gateway + Key Vault
- **GCP:** Use Cloud Load Balancer + Certificate Manager
- **Heroku/Render:** Automatic HTTPS

#### **Option 3: Let's Encrypt** (Free SSL)
```bash
# Install certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d api.yourdomain.com

# Auto-renewal
sudo certbot renew --dry-run
```

---

## 📋 Security Checklist

### Development
- [x] CORS configured for localhost
- [x] Security headers enabled
- [x] Rate limiting active
- [x] JWT tokens short-lived (30 min)
- [x] Passwords hashed with bcrypt
- [x] Input validation with Pydantic
- [ ] HTTPS (optional for local dev)

### Before Production
- [ ] Update CORS_ORIGINS to production URL
- [ ] Set ENVIRONMENT=production in .env
- [ ] Enable HTTPS (required)
- [ ] Use strong JWT_SECRET_KEY (32+ chars random)
- [ ] Implement refresh tokens (recommended)
- [ ] Upgrade to httpOnly cookies (recommended)
- [ ] Add Redis-based rate limiting (recommended)
- [ ] Enable database connection encryption
- [ ] Set up monitoring and logging
- [ ] Implement API versioning
- [ ] Add request/response logging
- [ ] Set up automated security scanning

---

## 🔐 Best Practices

### Environment Variables
```env
# ✅ Good
JWT_SECRET_KEY=a1b2c3d4e5f67890abcdef1234567890

# ❌ Bad
JWT_SECRET_KEY=mysecret123
```

### Password Requirements
Consider adding these validators:
- Minimum 8 characters ✓
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

### Token Expiration
```python
# ✅ Current: 30 minutes (good for learning)
ACCESS_TOKEN_EXPIRE_MINUTES=30

# 🔒 Production: Consider shorter with refresh token
ACCESS_TOKEN_EXPIRE_MINUTES=15
REFRESH_TOKEN_EXPIRE_DAYS=7
```

### Database Security
- Use MongoDB Atlas (cloud) with TLS/SSL
- Enable IP whitelisting
- Use database authentication
- Regular backups
- Audit logs enabled

---

## 🧪 Testing Security

### Test Rate Limiting:
```powershell
# Send multiple requests quickly
for ($i=1; $i -le 70; $i++) {
    Invoke-RestMethod http://localhost:8000/health
}
# Should return 429 after 60 requests
```

### Test CORS:
```javascript
// From browser console (different origin)
fetch('http://localhost:8000/health', {
  credentials: 'include'
}).then(r => r.json()).then(console.log)
```

### Test Security Headers:
```powershell
# Check response headers
Invoke-WebRequest http://localhost:8000/health | Select-Object -ExpandProperty Headers
```

### Test JWT Expiration:
```javascript
// Store token, wait 31 minutes, try to use it
// Should return 401 Unauthorized
```

---

## 📚 Additional Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [FastAPI Security](https://fastapi.tiangolo.com/tutorial/security/)
- [MongoDB Security Checklist](https://docs.mongodb.com/manual/administration/security-checklist/)

---

## 🆘 Common Issues

### CORS Errors
**Problem:** Frontend can't access API  
**Solution:** Add frontend URL to CORS_ORIGINS in .env

### Rate Limit Too Strict
**Problem:** Getting 429 errors during development  
**Solution:** Increase RATE_LIMIT_PER_MINUTE temporarily

### Token Expired Too Quickly
**Problem:** Users logged out too often  
**Solution:** Implement refresh token mechanism

### HTTPS Certificate Errors
**Problem:** Browser shows security warning  
**Solution:** Use mkcert for local dev, proper cert for production

---

**Last Updated:** January 29, 2026  
**Version:** 1.0.0
