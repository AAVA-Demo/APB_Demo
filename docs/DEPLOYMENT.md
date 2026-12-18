# Deployment Guide

## Prerequisites

- Node.js 18 or higher
- PostgreSQL 14 or higher
- SMTP server or email service credentials
- Domain for frontend and backend

## Environment Setup

### 1. Database Setup

```bash
# Create database
createdb password_reset_db

# Run migrations
cd backend
psql password_reset_db < migrations/001_create_users_table.sql
psql password_reset_db < migrations/002_create_reset_tokens_table.sql
psql password_reset_db < migrations/003_create_audit_logs_table.sql
```

### 2. Backend Configuration

```bash
cd backend
cp .env.example .env
# Edit .env with production values
npm install
```

### 3. Frontend Configuration

```bash
cd frontend
npm install
npm run build
```

## Production Deployment

### Backend Deployment

1. Set NODE_ENV=production
2. Configure production database
3. Set up email service
4. Configure CORS for frontend domain
5. Set up reverse proxy (nginx)
6. Enable HTTPS
7. Set up process manager (PM2)

### Frontend Deployment

1. Build production bundle
2. Deploy to static hosting (Vercel, Netlify, S3)
3. Configure environment variables
4. Set up CDN

## Security Checklist

- [ ] HTTPS enabled
- [ ] Environment variables secured
- [ ] Database credentials rotated
- [ ] Rate limiting configured
- [ ] CORS properly configured
- [ ] Security headers enabled (Helmet)
- [ ] Logging configured
- [ ] Monitoring set up

## Monitoring

- Application logs
- Error tracking
- Performance monitoring
- Uptime monitoring
- Email delivery monitoring

For detailed deployment instructions, consult your DevOps team.