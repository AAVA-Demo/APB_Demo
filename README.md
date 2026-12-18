# Password Reset Self-Service Application

## Overview
Self-service password recovery system for registered customers with secure token-based reset flow.

## Features
- Email-based password reset request
- Secure single-use reset tokens (30-minute expiry)
- Password policy enforcement
- Rate limiting and abuse prevention
- GDPR-compliant audit logging
- Security notification emails

## Architecture
- **Frontend**: React 18 with React Router
- **Backend**: Node.js with Express
- **Database**: PostgreSQL with Sequelize ORM
- **Email**: Nodemailer integration

## Project Structure
```
password-reset-self-service/
├── frontend/          # React frontend application
├── backend/           # Express backend API
├── docs/              # Documentation
└── tests/             # Test suites
```

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/harithav96/password-reset-self-service.git
cd password-reset-self-service
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Install frontend dependencies
```bash
cd ../frontend
npm install
```

4. Configure environment variables
```bash
cp backend/.env.example backend/.env
# Edit .env with your configuration
```

5. Run database migrations
```bash
cd backend
npm run migrate
```

6. Start development servers
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start
```

## Configuration

See `backend/.env.example` for required environment variables:
- Database connection
- Email service credentials
- JWT secret
- Rate limiting settings

## Security Features
- Cryptographically secure token generation
- Rate limiting (3 requests per 15 minutes per IP)
- Generic responses to prevent email enumeration
- Password policy enforcement
- HTTPS enforcement in production
- Audit logging for compliance

## Testing

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## Deployment

See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for production deployment instructions.

## Contributing

See [CONTRIBUTING.md](docs/CONTRIBUTING.md) for development guidelines.

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Support

For issues and questions, please open a GitHub issue or contact the development team.

## Related Documentation
- [DEVELOPER_NOTES/AUTH-100.md](DEVELOPER_NOTES/AUTH-100.md)
- [DEVELOPER_NOTES/AUTH-101.md](DEVELOPER_NOTES/AUTH-101.md)
- [Implementation Plan](docs/IMPLEMENTATION_PLAN.md)