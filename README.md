# ديونDZ - Debt Management Platform

منصة متكاملة لإدارة الديون والحسابات للمحلات التجارية في الجزائر.

## Features

- **Customer Management**: Add, edit, delete, search customers
- **Debt Tracking**: Record debts, partial payments, overdue tracking
- **Dashboard**: Stats, charts, recent activity
- **Reports**: PDF and Excel export
- **Blog**: Public blog with admin CRUD
- **Admin Panel**: Analytics, audit log, feedback, contact management
- **i18n**: Arabic (RTL) and French (LTR)
- **Dark Mode**: System-aware with manual toggle
- **Security**: Rate limiting, input validation, CSP headers

## Tech Stack

| Technology | Version |
|------------|---------|
| Next.js | 16.2.9 |
| React | 19.2.4 |
| TypeScript | 5.x |
| Tailwind CSS | 4.x |
| Prisma | 7.8.0 |
| Better Auth | 1.6.22 |
| next-intl | 4.13.0 |
| Zod | 4.4.3 |
| SQLite | via libsql |

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Installation

```bash
git clone <repo-url>
cd deondz
npm install
```

### Environment Variables

```bash
cp .env.example .env
# Edit .env with your settings
```

### Database Setup

```bash
npx prisma migrate dev
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000/ar](http://localhost:3000/ar) for Arabic or [http://localhost:3000/fr](http://localhost:3000/fr) for French.

### Production Build

```bash
npm run build
npm start
```

See [docs/production-deployment.md](docs/production-deployment.md) for detailed deployment instructions.

## Project Structure

See [PROJECT_MAP.md](PROJECT_MAP.md) for full directory structure.

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | SQLite database path |
| `BETTER_AUTH_SECRET` | Yes | Random 64-char secret |
| `BETTER_AUTH_URL` | Yes | App public URL |
| `CHARGILY_WEBHOOK_SECRET` | No | Chargily Pay webhook secret |

## Database Migration

```bash
# Create new migration after schema changes
npx prisma migrate dev --name description

# Apply migrations in production
npx prisma migrate deploy

# Regenerate client
npx prisma generate
```

## Backup

```bash
sqlite3 prisma/deondz.db ".backup 'backup-$(date +%Y%m%d).db'"
```

See [docs/backup-and-restore.md](docs/backup-and-restore.md) for automated backup setup.

## Chargily Pay Configuration

1. Create a Chargily Pay account
2. Get your webhook secret from the dashboard
3. Set `CHARGILY_WEBHOOK_SECRET` in `.env`
4. Configure webhook URL: `https://yourdomain.com/api/chargily/webhook`
5. Test mode is active by default

## PostgreSQL Migration

See [docs/migrate-to-postgresql.md](docs/migrate-to-postgresql.md) for production database migration.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npx prisma studio` | Open database UI |

## License

Private - All rights reserved.
