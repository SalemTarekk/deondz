# Changelog

## v0.1.0 (June 2026)

### MVP Release

**Core Features**
- Customer management (CRUD, search, mobile cards)
- Debt tracking with status badges and filters
- Payment recording with partial payments
- Dashboard with stat cards, monthly charts, recent activity
- Reports with PDF and Excel export
- User settings (name, store name)

**Public Pages**
- Landing page with hero, features, pricing, FAQ, footer
- Features overview, pricing, FAQ accordion
- Contact form, privacy policy, terms of service
- Blog with public listing and article pages
- Changelog page
- Public feedback form
- Custom 404 page, error boundary

**Admin Panel**
- Admin dashboard with stats overview
- Analytics page (users, stores, customers, debts, events)
- Audit log viewer with pagination
- Feedback management (list, read, close)
- Contact message inbox (read, archive)
- Blog article CRUD (create, publish, edit, delete)
- Subscription management

**Authentication & Security**
- Better Auth with email/password
- Server-side session validation (requireAuth, requireAdmin)
- Route protection middleware
- Rate limiting on all API routes
- Input validation on mutations and API routes
- CSP headers, X-Frame-Options, X-Content-Type-Options
- Referrer-Policy, XSS protection headers

**Internationalization**
- Arabic (RTL) and French (LTR) support via next-intl
- Translation files for auth, common, dashboard, etc.

**Technical**
- Next.js 16.2.9 with Turbopack
- Tailwind CSS v4 with dark mode
- Prisma 7 with SQLite + libsql adapter
- Zod 4 input validation
- Recharts for dashboard charts
- PDFKit for PDF reports
- ExcelJS for Excel exports
- Docker support (Dockerfile + docker-compose)
- Dynamic sitemap with hreflang alternates
- robots.txt configuration
- Database indexes for query performance
- 68 total routes, zero TypeScript errors
