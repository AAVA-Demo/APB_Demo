# Password Reset Self-Service

## Overview

Self-service password recovery system for registered customers (Jira Story: WFTES-2).

## Features

- **Password Reset Request Flow**: Users can request a password reset link via email
- **Secure Token Generation**: Cryptographically secure single-use tokens with 30-minute expiry
- **Rate Limiting**: 5 requests per hour per email address
- **Privacy-First Design**: Generic responses to prevent email enumeration
- **GDPR-Compliant Audit Logging**: Hashed identifiers, no PII in logs
- **Feature Flag Control**: `password_reset_self_service` flag for controlled rollout

## Technology Stack

### Frontend
- React 18
- React Router v6
- CSS3 (responsive design)

### Backend
- Python 3.9+
- Flask 3.0
- SQLAlchemy 2.0
- PostgreSQL

## Project Structure

```
.
├── src/                          # Frontend React application
│   ├── components/
│   │   └── auth/
│   │       ├── ForgotPasswordLink.jsx
│   │       ├── PasswordResetRequestForm.jsx
│   │       ├── EmailInput.jsx
│   │       └── ConfirmationMessage.jsx
│   ├── pages/
│   │   └── auth/
│   │       ├── LoginPage.jsx
│   │       └── ForgotPasswordPage.jsx
│   ├── services/
│   │   └── auth/
│   │       └── passwordResetService.js
│   ├── hooks/
│   │   ├── useFeatureFlag.js
│   │   └── usePasswordResetRequest.js
│   ├── utils/
│   │   └── validation/
│   │       └── emailValidator.js
│   ├── config/
│   │   └── featureFlags.js
│   └── styles/
│       └── auth/
│           └── passwordReset.css
│
├── backend/                      # Flask backend application
│   ├── controllers/
│   │   └── password_reset_controller.py
│   ├── services/
│   │   ├── password_reset_service.py
│   │   ├── token_service.py
│   │   ├── rate_limit_service.py
│   │   ├── audit_log_service.py
│   │   └── email_service.py
│   ├── repositories/
│   │   ├── password_reset_token_repository.py
│   │   ├── user_repository.py
│   │   ├── rate_limit_repository.py
│   │   └── audit_log_repository.py
│   ├── models/
│   │   ├── user.py
│   │   ├── password_reset_token.py
│   │   ├── rate_limit.py
│   │   └── audit_log.py
│   ├── validators/
│   │   └── password_reset_validator.py
│   ├── middleware/
│   │   └── feature_flag_middleware.py
│   ├── utils/
│   │   └── token_generator.py
│   ├── config/
│   │   └── feature_flags.py
│   ├── migrations/
│   │   ├── 001_create_users_table.sql
│   │   ├── 002_create_password_reset_tokens_table.sql
│   │   ├── 003_create_rate_limits_table.sql
│   │   └── 004_create_audit_logs_table.sql
│   ├── app.py
│   ├── database.py
│   └── requirements.txt
│
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js 16+ and npm
- Python 3.9+
- PostgreSQL 12+

### Backend Setup

1. **Create virtual environment**:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Set up database**:
   ```bash
   # Create PostgreSQL database
   createdb password_reset_db
   
   # Run migrations
   psql -d password_reset_db -f migrations/001_create_users_table.sql
   psql -d password_reset_db -f migrations/002_create_password_reset_tokens_table.sql
   psql -d password_reset_db -f migrations/003_create_rate_limits_table.sql
   psql -d password_reset_db -f migrations/004_create_audit_logs_table.sql
   ```

5. **Run backend server**:
   ```bash
   python app.py
   ```

   Server will start on `http://localhost:5000`

### Frontend Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment**:
   ```bash
   # Create .env file
   echo "REACT_APP_API_BASE_URL=http://localhost:5000" > .env
   echo "REACT_APP_FEATURE_PASSWORD_RESET_SELF_SERVICE=true" >> .env
   ```

3. **Run development server**:
   ```bash
   npm start
   ```

   Application will open at `http://localhost:3000`

## API Documentation

### POST /api/v1/auth/password-reset/request

Request a password reset link.

**Request Body**:
```json
{
  "email": "user@example.com"
}
```

**Success Response (200)**:
```json
{
  "success": true,
  "message": "If an account exists for this email, a reset link has been sent."
}
```

**Error Responses**:
- `400 Bad Request`: Invalid email format
- `404 Not Found`: Feature flag disabled
- `429 Too Many Requests`: Rate limit exceeded (returns generic 200 for security)

## Configuration

### Feature Flags

**Backend** (`.env`):
```bash
FEATURE_PASSWORD_RESET_SELF_SERVICE=false  # Default: OFF
```

**Frontend** (`.env`):
```bash
REACT_APP_FEATURE_PASSWORD_RESET_SELF_SERVICE=true
```

### Security Settings

- **Token Expiry**: 30 minutes (configurable via `PASSWORD_RESET_TOKEN_EXPIRY_MINUTES`)
- **Token Length**: 32 characters (configurable via `PASSWORD_RESET_TOKEN_LENGTH`)
- **Rate Limit**: 5 requests/hour (configurable via `PASSWORD_RESET_RATE_LIMIT_REQUESTS`)

## Security Features

1. **Privacy Protection**: Generic responses prevent email enumeration
2. **Cryptographically Secure Tokens**: Using Python's `secrets` module
3. **Single-Use Tokens**: Automatically invalidated after use
4. **Time-Based Expiration**: 30-minute token validity
5. **Rate Limiting**: Per-email request throttling
6. **GDPR Compliance**: Hashed identifiers in audit logs
7. **No PII in Logs**: Email addresses are hashed (SHA-256)

## Testing

### Backend Tests
```bash
cd backend
pytest tests/ --cov=backend
```

### Frontend Tests
```bash
npm test
```

## Dependencies

### External Services

1. **Email Service (AUTH-103)** - Required for production
   - Transactional email delivery
   - Template management
   - SPF/DKIM/DMARC validation

2. **Audit Log Service (AUTH-104)** - Required for compliance
   - GDPR-compliant log retention
   - Structured logging

### Related Stories

- **WFTES-1**: Epic - Enable self-service password recovery
- **WFTES-2**: This implementation - Request password reset link
- **AUTH-102**: Future - Complete password reset flow
- **AUTH-105**: Future - Password change notifications

## Deployment

### Pre-Production Checklist

- [ ] Security review completed (InfoSec)
- [ ] Email service integration (AUTH-103)
- [ ] Audit log configuration (AUTH-104)
- [ ] Feature flag set to OFF in production
- [ ] Monitoring and alerting configured
- [ ] Load testing completed
- [ ] Legal & Privacy sign-off

### Production Deployment

1. Deploy with feature flag OFF
2. Verify monitoring and alerting
3. Enable feature flag for internal testing
4. Gradual rollout to customers
5. Monitor metrics and error rates

## Monitoring

### Key Metrics

- Password reset request rate
- Email delivery success rate
- Token validation success rate
- Rate limit trigger frequency
- Error rates by type

### Success Criteria

- **Target**: 70% reduction in password-reset support tickets
- **Baseline**: 1,400 tickets/month
- **Goal**: ≤420 tickets/month
- **Completion Rate**: ≥80% (reset link requested → password set)

## Support

For issues or questions:
- Jira: WFTES-2
- Documentation: Confluence (see story links)
- Security: InfoSec Manager
- Platform Team: Email service integration

## License

Internal use only - Proprietary
