# HR & Payroll Management System - Setup Guide

## Prerequisites

Before you begin, ensure you have:
- Node.js 18+ installed
- pnpm package manager (or npm/yarn)
- A Neon PostgreSQL database (provided via v0 integration)
- A code editor (VS Code recommended)

## Quick Start (5 minutes)

### 1. Verify Environment Variables

Check that your project has these environment variables set in the **Vars** section (top right → Settings):

```
DATABASE_URL=postgresql://...  (auto-set by Neon integration)
BETTER_AUTH_SECRET=...          (must be manually set - run: openssl rand -base64 32)
BETTER_AUTH_URL=                (optional - auto-configured)
```

If `BETTER_AUTH_SECRET` is missing, add it now:
- Click **Settings** → **Vars** → **Add Variable**
- Key: `BETTER_AUTH_SECRET`
- Value: Run `openssl rand -base64 32` in terminal and paste the result

### 2. Install Dependencies

The project already has dependencies installed. To verify:

```bash
pnpm install
```

### 3. Start Development Server

```bash
pnpm dev
```

The app will be available at `http://localhost:3000`

## System Architecture

### Database Structure
- **Better Auth Tables**: user, session, account, verification (auto-managed)
- **HR Tables**: employees, departments, positions, attendance, leaves, payroll, performance_reviews, etc.
- **Utility Tables**: notifications, audit_logs, employee_documents, hr_settings

### Authentication Flow
1. User visits `/` → redirected to `/sign-in`
2. User creates account via `/sign-up`
3. Better Auth handles password hashing and session management
4. After login → redirected to `/dashboard`
5. All dashboard pages are protected (require active session)

### Navigation Structure
```
/dashboard
├── /dashboard/                 (Overview & Statistics)
├── /dashboard/employees        (Employee Management)
├── /dashboard/organization     (Departments & Positions)
├── /dashboard/attendance       (Attendance Tracking)
├── /dashboard/leaves           (Leave Management)
├── /dashboard/payroll          (Payroll Processing)
├── /dashboard/performance      (Performance Reviews)
├── /dashboard/approvals        (Request Approvals)
├── /dashboard/reports          (Reports & Analytics)
├── /dashboard/settings         (System Settings)
```

## First-Time Setup Tasks

### Step 1: Create Your Admin Account
1. Navigate to `http://localhost:3000`
2. Click "Sign up"
3. Fill in:
   - Name: Your name
   - Email: admin@company.local
   - Password: Strong password (min 8 chars)
4. Click "Sign up"
5. You're logged in! Now you're on the dashboard

### Step 2: Seed Demo Data (Optional)
To populate the system with realistic demo data:

1. Click the **"Seed Database"** button on the dashboard
2. This will create:
   - 500+ employees across 5 departments
   - Department hierarchy and 30+ positions
   - 6 months of attendance records
   - Leave types and balances
   - 6 payroll cycles with salary details
   - Performance reviews
   - Notification history

**Note**: Seeding takes ~10-30 seconds. You'll see a success message when complete.

### Step 3: Explore Modules
Navigate through each module using the sidebar:

- **Dashboard** - View KPIs and recent activity
- **Employees** - Search, filter, and manage employee records
- **Organization** - View department structure and positions
- **Attendance** - Track daily check-ins and work hours
- **Leaves** - Manage leave types, requests, and balances
- **Payroll** - Create and process payroll cycles
- **Performance** - Conduct and review performance evaluations
- **Approvals** - Process pending requests and approvals
- **Reports** - Generate HR analytics and reports
- **Settings** - Configure system preferences

## Database Management

### Viewing Data

To see what's in your database:

1. Open Neon Console: https://console.neon.tech
2. Select your project
3. Go to "SQL Editor"
4. Run queries like:
   ```sql
   -- Check employees
   SELECT * FROM employees LIMIT 10;
   
   -- Check attendance
   SELECT * FROM attendance WHERE date = '2024-01-15';
   
   -- Check payroll
   SELECT * FROM payroll_cycles;
   ```

### Resetting Data

To clear all HR data (keep Better Auth tables):

```sql
-- Delete in reverse order of dependencies
DELETE FROM audit_logs;
DELETE FROM notifications;
DELETE FROM employee_documents;
DELETE FROM performance_reviews;
DELETE FROM payroll_details;
DELETE FROM payroll_cycles;
DELETE FROM leave_balances;
DELETE FROM leave_requests;
DELETE FROM attendance;
DELETE FROM employees;
DELETE FROM positions;
DELETE FROM departments;
DELETE FROM leave_types;
DELETE FROM hr_settings;
DELETE FROM approvals;
```

To reset everything (including users):
```sql
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
-- Then re-run schema creation from Neon dashboard
```

## Development Tips

### File Structure
```
app/
├── api/auth/[...all]/route.ts    # Better Auth handler
├── sign-in/page.tsx              # Login page
├── sign-up/page.tsx              # Registration page
├── dashboard/
│   ├── layout.tsx                # Main layout with sidebar
│   ├── page.tsx                  # Dashboard home
│   ├── employees/page.tsx        # Employee module
│   ├── attendance/page.tsx       # Attendance module
│   └── ...other modules

lib/
├── auth.ts                       # Better Auth config
├── auth-client.ts               # Client-side auth
├── db/
│   ├── index.ts                 # Drizzle client
│   └── schema.ts                # Database schema (all tables)

actions/
├── seed.ts                       # Data seeding action
```

### Adding New Features

1. **New Database Table**:
   - Add schema to `lib/db/schema.ts`
   - Create via Neon SQL editor

2. **New API Route**:
   - Create `app/api/your-route/route.ts`
   - Import from `lib/auth` and `lib/db`
   - Validate session with `auth.api.getSession()`
   - Use `db` for database queries

3. **New Dashboard Page**:
   - Create `app/dashboard/your-module/page.tsx`
   - Add to sidebar navigation in `app/dashboard/layout.tsx`
   - Use Card, Table from shadcn/ui

### Database Queries

All queries use Drizzle ORM with type safety:

```typescript
import { db } from '@/lib/db'
import { employees, departments } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'

// Get all employees
const allEmployees = await db.select().from(employees)

// Filter
const activeEmployees = await db
  .select()
  .from(employees)
  .where(eq(employees.isActive, true))

// Join
const employeesWithDept = await db
  .select()
  .from(employees)
  .innerJoin(departments, eq(employees.departmentId, departments.id))
```

## Troubleshooting

### "Invalid origin" Error
**Problem**: Authentication fails with origin error
**Solution**: The app is running on an unexpected port
- Check if `pnpm dev` is running
- Clear browser cookies for localhost
- Restart dev server: `pnpm dev`

### "Database connection failed"
**Problem**: Can't connect to Neon database
**Solution**:
1. Verify `DATABASE_URL` is set in Vars
2. Go to Settings → Integrations → Neon
3. Confirm the Neon project is selected and active
4. Check Neon status at https://console.neon.tech

### "Tables don't exist"
**Problem**: Getting table not found errors
**Solution**:
1. Go to Neon console
2. Check "SQL Editor" tab
3. Verify all tables are created (you should see ~15 tables)
4. If missing, contact support

### "Seed data won't load"
**Problem**: Button doesn't work or data doesn't appear
**Solution**:
1. Check browser console (F12) for errors
2. Wait 10-30 seconds (seeding is slow with lots of data)
3. Reload page after completion
4. Check Neon database directly to see if data was created

## Deployment to Vercel

### 1. Connect to GitHub
1. Push your code to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Import your GitHub repository

### 2. Configure Environment
1. In Vercel project settings, add environment variables:
   - `DATABASE_URL` - from Neon
   - `BETTER_AUTH_SECRET` - same value as local
   - `BETTER_AUTH_URL` - leave empty (auto-configured)

### 3. Deploy
Click "Deploy" - your app will be live in 2-3 minutes!

## API Documentation

### Authentication Endpoints
- `POST /api/auth/sign-up` - Create new user
- `POST /api/auth/sign-in` - Login user
- `POST /api/auth/sign-out` - Logout user
- `GET /api/auth/session` - Get current session

### Server Actions (Database Operations)
All database operations use server actions in `app/actions/`:
- `seedDatabase()` - Populate with demo data
- Add custom actions for your business logic

## Support & Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Drizzle ORM**: https://orm.drizzle.team
- **Better Auth**: https://www.better-auth.com
- **Neon PostgreSQL**: https://neon.tech/docs
- **shadcn/ui**: https://ui.shadcn.com
- **Tailwind CSS**: https://tailwindcss.com

---

**Ready to go!** Start with creating your admin account, then explore the demo data by clicking "Seed Database" on the dashboard.
