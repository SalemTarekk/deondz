# ديونDZ - Project Map

## Structure

```
src/
├── app/                          # Next.js App Router
│   ├── [locale]/                 # Internationalized routes
│   │   ├── (dashboard)/          # Authenticated layout
│   │   │   ├── admin/            # Admin panel pages
│   │   │   ├── customers/        # Customer management
│   │   │   ├── dashboard/        # Main dashboard
│   │   │   ├── debts/            # Debt management
│   │   │   ├── reports/          # Reports & exports
│   │   │   ├── settings/         # User settings
│   │   │   └── layout.tsx        # Sidebar + header
│   │   ├── (public)/             # Public pages
│   │   ├── blog/                 # Blog (public)
│   │   ├── changelog/            # Changelog
│   │   ├── contact/              # Contact form
│   │   ├── faq/                  # FAQ page
│   │   ├── features/             # Features page
│   │   ├── login/                # Login page
│   │   ├── pricing/              # Pricing page
│   │   ├── privacy/              # Privacy policy
│   │   ├── register/             # Registration
│   │   ├── terms/                # Terms of service
│   │   ├── error.tsx             # Error boundary
│   │   ├── layout.tsx            # Root locale layout
│   │   ├── loading.tsx           # Loading state
│   │   └── not-found.tsx         # 404 page
│   ├── api/                      # API routes
│   │   ├── admin/                # Admin API
│   │   ├── auth/                 # Better Auth
│   │   ├── chargily/             # Payment webhooks
│   │   ├── feedback/             # Public feedback
│   │   ├── reports/              # PDF/Excel export
│   │   ├── settings/             # User settings API
│   │   └── subscription/         # Subscription API
│   ├── favicon.ico
│   ├── globals.css               # Tailwind v4 + theme
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Root redirect
│   ├── robots.ts                 # SEO robots
│   └── sitemap.ts                # Dynamic sitemap
├── features/                     # Feature modules
│   ├── analytics/                # Analytics service
│   ├── audit/                    # Audit logging
│   ├── auth/                     # Better Auth config
│   ├── customers/                # Customer CRUD
│   ├── dashboard/                # Dashboard stats
│   ├── debts/                    # Debt management
│   ├── payments/                 # Payment processing
│   ├── reports/                  # Report generation
│   └── settings/                 # Settings service
├── i18n/                         # Internationalization
│   ├── request.ts                # next-intl config
│   └── routing.ts                # Route config
├── messages/                     # Translation files
│   ├── ar.json                   # Arabic
│   └── fr.json                   # French
├── shared/                       # Shared utilities
│   ├── lib/                      # Services & helpers
│   │   ├── api-security.ts       # API security helper
│   │   ├── auth-utils.ts         # Server auth helpers
│   │   ├── prisma.ts             # Prisma client
│   │   ├── rate-limiter.ts       # In-memory rate limiter
│   │   └── utils.ts              # General utilities
│   ├── middleware.ts             # Auth middleware
│   └── ui/                       # UI components
│       ├── Badge.tsx
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Dropdown.tsx
│       ├── EmptyState.tsx
│       ├── index.ts
│       ├── Input.tsx
│       ├── Loading.tsx
│       ├── Modal.tsx
│       ├── Select.tsx
│       ├── Table.tsx
│       └── Toast.tsx
└── types/                        # TypeScript types
    └── index.ts

prisma/
├── schema.prisma                 # Database schema
├── migrations/                   # All migrations
│   ├── 20260629145008_init/
│   ├── 20260629150857_add_subscriptions/
│   └── 20260629154411_add_indexes/
└── dev.db                        # SQLite database (dev)

docs/                             # Documentation
├── backup-and-restore.md
├── migrate-to-postgresql.md
└── production-deployment.md
```

## Tech Stack

- **Framework**: Next.js 16.2.9 (Turbopack)
- **Language**: TypeScript 6
- **Styling**: Tailwind CSS v4 (no @apply)
- **Database**: SQLite via Prisma 7 + @prisma/adapter-libsql
- **Auth**: Better Auth 1.6 with email/password
- **i18n**: next-intl 4 (Arabic/French, RTL support)
- **Charts**: Recharts 3
- **PDF**: PDFKit
- **Excel**: ExcelJS
- **Validation**: Zod 4

## Key Decisions

- Server actions for mutations, API routes for admin data
- Card components exported as named exports (not Card.Content)
- Audit logs silently catch errors to never block operations
- In-memory rate limiter (Map-based, 60s window)
- Arabic hardcoded UI + next-intl translations for common strings
- Dark mode via `.dark` class with localStorage persistence

## Routes

| Route | Type | Description |
|-------|------|-------------|
| `/` | Static | Landing page |
| `/features` | Static | Features overview |
| `/pricing` | Static | Pricing page |
| `/faq` | Client | FAQ accordion |
| `/contact` | Client | Contact form |
| `/privacy` | Static | Privacy policy |
| `/terms` | Static | Terms of service |
| `/changelog` | Static | Version history |
| `/blog` | Server | Blog listing |
| `/blog/[slug]` | Server | Article page |
| `/feedback` | Client | Public feedback form |
| `/login` | Client | Login form |
| `/register` | Client | Registration form |
| `/dashboard` | Server | Stats + charts + activity |
| `/customers` | Server+Client | Customer list + CRUD |
| `/customers/[id]` | Server | Customer detail |
| `/debts` | Server+Client | Debt list + CRUD |
| `/debts/[id]` | Client | Debt detail |
| `/reports` | Server | Report summary |
| `/settings` | Client | Profile settings |
| `/admin` | Server | Admin dashboard |
| `/admin/analytics` | Client | System analytics |
| `/admin/audit` | Client | Audit log |
| `/admin/feedback` | Client | Manage feedback |
| `/admin/contact` | Client | Manage contact messages |
| `/admin/subscriptions` | Client | Subscription management |
| `/admin/blog` | Client | Article management |
| `/admin/blog/create` | Client | Create article |
| `/admin/blog/[id]/edit` | Client | Edit article |

## Environment Variables

See `.env.example` for all required variables.
