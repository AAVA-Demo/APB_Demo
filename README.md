# Password Reset Self-Service Application

## Project Overview
**Jira Story:** WFTES-16 (Parent Epic: WFTES-1)  
**Project:** Shield Insurance - Self-Service Password Recovery & Appointment Management

### Business Objectives
- Reduce password-reset support tickets by 70% (from ~1,400/month to ≤420/month)
- Enable self-service password recovery for registered customers
- Provide appointment rescheduling functionality
- Target reset completion rate ≥80%
- Reduce average resolution time from 26 hours

### Features Implemented
1. **Password Reset Flow**
   - Request password reset via email
   - Time-limited reset links (30 minutes expiry)
   - Single-use reset tokens
   - Password policy enforcement
   - Security notification emails

2. **Appointment Rescheduling**
   - View existing appointments
   - Reschedule appointments with availability validation
   - Conflict detection and prevention
   - Confirmation notifications

3. **Security & Compliance**
   - Rate limiting (3 requests per 15 minutes)
   - Audit logging for all security events
   - GDPR compliance
   - No email enumeration

## Repository Structure

```
password-reset-self-service/
├── backend/                    # Node.js/Express backend
│   ├── src/
│   │   ├── controllers/       # Request handlers
│   │   ├── services/          # Business logic
│   │   ├── repositories/      # Data access layer
│   │   ├── models/            # Database models
│   │   ├── middleware/        # Express middleware
│   │   ├── routes/            # API routes
│   │   ├── utils/             # Utility functions
│   │   ├── config/            # Configuration
│   │   ├── migrations/        # Database migrations
│   │   ├── app.js             # Express app setup
│   │   └── server.js          # Server entry point
│   ├── package.json
│   └── .env.example
├── frontend/                   # React frontend
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API services
│   │   ├── context/           # React context
│   │   ├── hooks/             # Custom hooks
│   │   ├── utils/             # Utilities
│   │   └── App.jsx            # Root component
│   ├── package.json
│   └── .env.example
├── DEVELOPER_NOTES/           # Existing documentation
└── README.md
```

## Technology Stack

### Backend
- **Framework:** Node.js with Express.js
- **Database:** PostgreSQL with Sequelize ORM
- **Authentication:** JWT (JSON Web Tokens)
- **Email:** Nodemailer (provider TBD)
- **Security:** Helmet, CORS, bcrypt, express-rate-limit
- **Logging:** Winston
- **Testing:** Jest, Supertest

### Frontend
- **Framework:** React 18+
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **State Management:** React Context API + Hooks
- **UI Library:** Material-UI / Tailwind CSS (TBD)
- **Testing:** Jest, React Testing Library

## Getting Started

### Prerequisites
- Node.js >= 16.0.0
- PostgreSQL >= 12
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Set up database:**
   ```bash
   # Create database
   createdb password_reset_db
   
   # Run migrations
   npm run migrate
   ```

5. **Start development server:**
   ```bash
   npm run dev
   ```

   Server will run on http://localhost:3000

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

   Application will run on http://localhost:5173

## API Documentation

### Authentication Endpoints

#### Request Password Reset
```http
POST /api/auth/request-reset
Content-Type: application/json

{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "If an account exists with this email, a password reset link has been sent."
}
```

#### Validate Reset Token
```http
GET /api/auth/validate-token/:token
```

**Response:**
```json
{
  "valid": true,
  "expired": false,
  "message": "Token is valid"
}
```

#### Reset Password
```http
POST /api/auth/reset-password
Content-Type: application/json

{
  "token": "reset-token-here",
  "newPassword": "NewSecureP@ssw0rd"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Password has been reset successfully."
}
```

### Appointment Endpoints

#### Get Appointments
```http
GET /api/appointments
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "appointments": [...],
    "total": 5
  }
}
```

#### Reschedule Appointment
```http
POST /api/appointments/:id/reschedule
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "newDate": "2026-12-25",
  "newTime": "14:00",
  "reason": "Schedule conflict"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "appointment": {...}
  },
  "message": "Appointment rescheduled successfully"
}
```

#### Check Availability
```http
GET /api/appointments/availability?date=2026-12-25&time=14:00&duration=60
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "available": true,
    "conflicts": [],
    "alternativeSlots": []
  }
}
```

## Testing

### Backend Tests
```bash
cd backend

# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Run integration tests only
npm run test:integration

# Watch mode
npm run test:watch
```

### Frontend Tests
```bash
cd frontend

# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Watch mode
npm test -- --watch
```

## Security Features

### Password Policy
- Minimum 8 characters
- At least 1 uppercase letter
- At least 1 lowercase letter
- At least 1 number
- At least 1 special character
- Cannot be same as previous password

### Rate Limiting
- Password reset requests: 3 per 15 minutes per IP
- Prevents brute force attacks

### Token Security
- 256-bit cryptographically secure tokens
- 30-minute expiration
- Single-use enforcement
- Hashed storage in database

### Audit Logging
- All password reset events logged
- All appointment reschedule events logged
- IP address and user agent tracking
- 90-day retention (configurable)

## Environment Variables

### Backend (.env)
```bash
# Server
NODE_ENV=development
PORT=3000

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/password_reset_db

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRY=24h

# Password Reset
PASSWORD_RESET_TOKEN_EXPIRY=30

# Email Service (TO BE CONFIGURED)
EMAIL_SERVICE_API_KEY=your-api-key
EMAIL_FROM=noreply@shieldinsurance.com

# Frontend
FRONTEND_URL=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=3

# Audit Logs
AUDIT_LOG_RETENTION_DAYS=90
```

### Frontend (.env)
```bash
REACT_APP_API_BASE_URL=http://localhost:3000/api
REACT_APP_ENVIRONMENT=development
```

## Deployment

### Prerequisites
- Production PostgreSQL database
- Email service provider configured (SendGrid, AWS SES, etc.)
- SSL certificates
- Environment variables configured

### Backend Deployment
```bash
cd backend

# Install production dependencies
npm ci --production

# Run database migrations
NODE_ENV=production npm run migrate

# Start server
NODE_ENV=production npm start
```

### Frontend Deployment
```bash
cd frontend

# Build production bundle
npm run build

# Deploy dist/ folder to hosting service
```

## Monitoring & Maintenance

### Health Check
```http
GET /health
```

### Scheduled Jobs
1. **Cleanup Expired Tokens** (Daily)
   - Removes expired password reset tokens

2. **Cleanup Old Audit Logs** (Weekly)
   - Removes audit logs older than retention period

### Logging
- Application logs: `backend/logs/app.log`
- Log rotation: 7 days, 10MB max size
- Log levels: ERROR, WARN, INFO, DEBUG

## Known Issues & TODOs

### Pending Clarifications (from Code Generation Context)
1. **GAP-01:** Rescheduling limits (how many times per appointment?)
2. **GAP-02:** Availability validation rules (buffer time, business hours, blackout periods)
3. **GAP-03:** Email notification content and templates (pending legal approval)
4. **GAP-04:** Audit log retention period (GDPR requirements for India and EU)
5. **GAP-06:** Minimum advance notice for rescheduling
6. **GAP-07:** Email service provider selection
7. **GAP-09:** Authentication integration (existing vs new system)
8. **GAP-10:** Regional differences (India vs EU customers)

### Blocking Dependencies
- ❌ Email service setup (Platform Team)
- ❌ Security review and penetration test (InfoSec)
- ❌ Legal and privacy sign-off
- ❌ Database provisioning

## Contributing

### Code Style
- **JavaScript:** ESLint with Airbnb config
- **React:** Functional components with hooks
- **Naming:** camelCase for functions/variables, PascalCase for components
- **Testing:** Minimum 80% code coverage

### Commit Message Convention
```
feat(JIRA-ID): Brief description of feature
fix(JIRA-ID): Brief description of fix
test(JIRA-ID): Brief description of test
docs(JIRA-ID): Brief description of documentation
```

### Pull Request Process
1. Create feature branch: `feature/JIRA-ID-description`
2. Implement changes with tests
3. Ensure all tests pass
4. Update documentation
5. Submit PR with detailed description
6. Address code review feedback

## Support

### Documentation
- **Developer Notes:** See `DEVELOPER_NOTES/` directory
- **API Documentation:** See API_DOCUMENTATION.md (to be created)
- **Architecture Diagrams:** See docs/architecture/ (to be created)

### Contact
- **Project Lead:** Haritha Vinnakota (haritha.vinnakota@ascendion.com)
- **Jira Project:** WFTES
- **Repository:** https://github.com/harithav96/password-reset-self-service

## License

Proprietary - Shield Insurance © 2026

---

**Implementation Status:** ✅ Backend Core Services Implemented  
**Last Updated:** 2026-12-18  
**Version:** 1.0.0  
**Jira Stories:** WFTES-16, WFTES-1