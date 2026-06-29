# Production Deployment Guide

## Prerequisites

- Node.js 20+
- npm 10+
- A domain name (e.g., deondz.com)
- Optional: PostgreSQL (for production)

## Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Required variables:

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | Database connection string | `file:./prisma/deondz.db` |
| `BETTER_AUTH_SECRET` | Random 64-char secret | `openssl rand -hex 32` |
| `BETTER_AUTH_URL` | Public URL of your app | `https://deondz.com` |
| `CHARGILY_WEBHOOK_SECRET` | Chargily Pay webhook secret | (from Chargily dashboard) |

## Deployment Options

### Option 1: VPS / Dedicated Server

```bash
# Install dependencies
npm ci --production

# Generate Prisma client
npx prisma generate

# Build
npm run build

# Run database migrations
npx prisma migrate deploy

# Start
npm start
```

Recommended process manager: PM2

```bash
npm install -g pm2
pm2 start npm --name "deondz" -- start
```

### Option 2: Docker

```bash
docker compose build
docker compose up -d
```

### Option 3: Vercel / Serverless

1. Connect your GitHub repository
2. Set environment variables in Vercel dashboard
3. Set build command: `npx prisma generate && npm run build`
4. Set output directory: `.next`
5. Note: SQLite is not supported on Vercel. Use PostgreSQL instead.

## Security Checklist

- [ ] `BETTER_AUTH_SECRET` is a strong random string
- [ ] HTTPS is enabled (use reverse proxy like Nginx/Caddy)
- [ ] Database is backed up regularly
- [ ] Rate limiting is active
- [ ] CSP headers are configured
- [ ] Cookie `Secure` flag is set in production

## Monitoring

- Application logs: `pm2 logs deondz`
- System monitoring: `htop`, `df -h`
- Database size: Check the `.db` file size
