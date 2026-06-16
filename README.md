# Enterprise HR & Payroll Management System

A comprehensive, production-ready HR and payroll management platform built with modern web technologies.

## Features

### 12 Complete Modules

1. **Dashboard** - Overview with KPIs, recent activities, and quick actions
2. **Employee Management** - Full employee lifecycle management
3. **Organization Structure** - Departments, positions, and hierarchy
4. **Attendance Tracking** - Daily check-in/check-out and work hours
5. **Leave Management** - Request, approve, and track leaves
6. **Payroll Processing** - Salary calculation and payroll cycles
7. **Performance Reviews** - Employee evaluations and feedback
8. **Approvals & Workflows** - Request management and approvals
9. **Reports & Analytics** - HR insights and data analysis
10. **Settings** - System configuration and preferences
11. **Document Management** - Employee document storage
12. **Audit & Notifications** - System logs and alerts

### Technical Highlights

✅ **Frontend**
- Next.js 16 with React 19
- TypeScript for type safety
- Tailwind CSS v4 styling
- shadcn/ui components
- Responsive design (mobile, tablet, desktop)

✅ **Backend**
- Next.js API routes
- Better Auth for authentication
- Server Actions for secure mutations
- Drizzle ORM for database queries

✅ **Database**
- Neon PostgreSQL
- 15+ well-designed tables
- Relationships and constraints
- Audit logging built-in

✅ **Demo Data**
- 500+ pre-seeded employees
- 5 department hierarchy
- 6 months of attendance records
- Full payroll history
- Leave balances and requests

## Quick Start

### 1. Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)
- Neon database (auto-set up via v0)

### 2. Environment Setup
Make sure these variables are set in your project settings:
```
DATABASE_URL=...          (auto-set by Neon)
BETTER_AUTH_SECRET=...    (generate: openssl rand -base64 32)
```

### 3. Install & Run
```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open http://localhost:3000 and sign up!

### 4. Seed Demo Data (Optional)
Click the "Seed Database" button on the dashboard to populate with realistic demo data.

## Project Structure

```
app/                      # Next.js app router pages
├── api/                  # API routes & Better Auth
├── dashboard/           # Protected admin interface
├── sign-in/             # Authentication pages
└── sign-up/

lib/
├── auth.ts              # Better Auth configuration
├── auth-client.ts       # Client-side auth hooks
└── db/
    ├── index.ts         # Drizzle database client
    └── schema.ts        # Database table definitions

public/                   # Static assets
components/              # Reusable React components
