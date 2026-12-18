# Password Reset Self-Service

## Overview

Self-service password reset functionality for registered customers.

**Jira Story:** WFTES-2 - Allow registered customers to request a password reset link by email

## Features

- ✅ Password reset request page with email input
- ✅ Secure token generation (30-minute expiration)
- ✅ Email delivery with reset link
- ✅ Rate limiting (5 requests per hour per email)
- ✅ GDPR-compliant audit logging
- ✅ Feature flag control
- ✅ Generic responses (prevents email enumeration)

## Technology Stack

### Frontend
- React.js 18.x
- Axios (HTTP client)
- React Router (routing)

### Backend
- Python 3.11+
- Flask 3.0
- PostgreSQL (database)
- SQLAlchemy (ORM)
- Bcrypt (password hashing)

## Project Structure

```
.
├── frontend/
│   ├── src/
│   │   ├── pages/auth/
│   │   ├── components/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── validation/
│   │   ├── constants/
│   │   └── utils/
│   └── public/
├── backend/
│   ├── app/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── models/
│   │   ├── validators/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── utils/
│   ├── migrations/
│   └── run.py
└── README.md
```

## Setup Instructions

### Backend Setup

1. **Create virtual environment:**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Create database:**
   ```bash
   createdb password_reset_db
   ```

5. **Run migrations:**
   ```bash
   flask db upgrade
   ```

6. **Start server:**
   ```bash
   python run.py
   ```

### Frontend Setup

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with API URL
   ```

3. **Start development server:**
   ```bash
   npm start
   ```

## API Endpoints

### Password Reset Request
```
POST /api/v1/auth/password-reset/request
Content-Type: application/json

Request:
{
  "email": "user@example.com"
}

Response (200 OK):
{
  "success": true,
  "message": "If an account exists for this email, a reset link has been sent."
}
```

### Verify Token
```
GET /api/v1/auth/password-reset/verify?token=<token>

Response (200 OK):
{
  "success": true,
  "message": "Token is valid"
}
```

### Complete Reset
```
POST /api/v1/auth/password-reset/complete
Content-Type: application/json

Request:
{
  "token": "<reset-token>",
  "newPassword": "NewSecurePassword123!"
}

Response (200 OK):
{
  "success": true,
  "message": "Password has been successfully reset"
}
```

## Security Features

- **Cryptographically secure token generation** (32 bytes)
- **Token hashing** (SHA-256) before storage
- **Single-use tokens** with expiration tracking
- **Rate limiting** (5 requests/hour per email)
- **Generic responses** (prevents email enumeration)
- **HTTPS-only** endpoints (production)
- **GDPR-compliant audit logging** with hashed identifiers

## Configuration

### Feature Flag

Password reset is controlled by feature flag:
```
FEATURE_PASSWORD_RESET_SELF_SERVICE=true
```

### Token Expiration

Default: 30 minutes
```
PASSWORD_RESET_TOKEN_EXPIRY_MINUTES=30
```

### Rate Limiting

Default: 5 requests per hour
```
PASSWORD_RESET_RATE_LIMIT_MAX=5
PASSWORD_RESET_RATE_LIMIT_WINDOW_HOURS=1
```

## Testing

### Backend Tests
```bash
cd backend
pytest
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Deployment

### Environment Variables (Production)

```bash
FLASK_ENV=production
SECRET_KEY=<strong-secret-key>
DATABASE_URL=<production-database-url>
EMAIL_SERVICE_API_KEY=<email-service-api-key>
FEATURE_PASSWORD_RESET_SELF_SERVICE=true
```

### Database Migrations

```bash
flask db upgrade
```

## Monitoring

- **Email delivery rate:** 95% within 60 seconds
- **API response time:** < 500ms
- **Rate limit violations:** Logged in audit logs
- **Token expiration cleanup:** Run daily

## Compliance

- **GDPR:** Audit logs use hashed identifiers
- **Data retention:** 90 days (EU), 365 days (India)
- **Right to erasure:** Supported via audit log cleanup

## Support

For issues or questions, please contact the development team.

## License

Proprietary - All rights reserved

---

**Implementation Date:** January 2027  
**Version:** 1.0.0  
**Status:** ✅ Complete