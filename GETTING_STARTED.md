# Getting Started with HR & Payroll System

## 📋 Quick Setup Checklist

- [ ] Verify environment variables are set
- [ ] Install dependencies: `pnpm install`
- [ ] Start dev server: `pnpm dev`
- [ ] Open http://localhost:3000
- [ ] Create admin account (sign up)
- [ ] (Optional) Seed database with demo data

---

## Step-by-Step Setup

### Step 1: Check Environment Variables

Your project needs `BETTER_AUTH_SECRET` to be set.

**How to add it:**
1. Click **Settings** (top right) → **Vars**
2. Click **Add Variable**
3. Set:
   - Key: `BETTER_AUTH_SECRET`
   - Value: Generate one by running in terminal:
     ```bash
     openssl rand -base64 32
     ```
4. Click **Save**

The `DATABASE_URL` should already be set by the Neon integration.

### Step 2: Install Dependencies

```bash
cd /vercel/share/v0-project
pnpm install
```

### Step 3: Start the Application

```bash
pnpm dev
```

You'll see output like:
```
> ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

### Step 4: Access the Application

1. Open http://localhost:3000 in your browser
2. You'll be redirected to `/sign-in`
3. Click "Sign up" to create your account
4. Fill in:
   - **Name**: Your name (e.g., "Admin User")
   - **Email**: admin@company.local
   - **Password**: Strong password (8+ chars)
5. Click **Sign up**

### Step 5: Explore the Dashboard

Once logged in, you'll see the main dashboard with 12 modules in the sidebar:

```
Dashboard Home
├── Employees
├── Organization
├── Attendance
├── Leaves
├── Payroll
├── Performance
├── Approvals
├── Reports
└── Settings
```

---

## Loading Demo Data

### Option A: Click the Seed Button (Recommended)
1. Go to Dashboard home page (`/dashboard`)
2. Look for the **"Seed Database with Demo Data"** button
3. Click it
4. Wait 10-30 seconds while data is being created
5. You'll see a success message
6. Refresh the page to see populated data

### Option B: Manual SQL
If you want to seed via Neon console:

1. Go to https://console.neon.tech
2. Click your project
3. Go to **SQL Editor**
4. Run the seed script (available in `/scripts/seed.mjs`)

### What Gets Seeded
- **500+ Employees** across 5 departments
- **5 Departments** with hierarchy
- **30+ Job Positions**
- **6 Months Attendance** records
- **Leave Types** (vacation, sick, personal)
- **Leave Balances** for all employees
- **6 Payroll Cycles** with salary details
- **Performance Reviews**
- **Audit Logs** and notifications

---

## Using Each Module

### Dashboard Home
- **View**: KPIs, statistics, and recent activities
- **Actions**: Quick links to common tasks

### Employees
- **View**: All employees with filters
- **Search**: By name, email, or employee ID
- **Actions**: View details, edit information, manage documents

### Organization
- **View**: Department structure and hierarchy
- **View**: All job positions and salary grades
- **Actions**: Create/edit departments and positions

### Attendance
- **View**: Daily attendance records
- **Filter**: By date range, department, or employee
- **Track**: Check-in time, check-out time, working hours

### Leaves
- **Request**: Submit new leave requests
- **View**: Your leave balance by type
- **Track**: Historical leave requests
- **Manage**: Leave types and configurations

### Payroll
- **Create**: New payroll cycles
- **View**: Payroll details and history
- **Calculate**: Salaries, allowances, deductions
- **Process**: Finalize and approve payroll

### Performance
- **Create**: Performance review forms
- **Rate**: Employees across dimensions
- **Track**: Review history and goals
- **Feedback**: Comments and improvement areas

### Approvals
- **View**: Pending approvals
- **Action**: Approve or reject requests
- **Track**: Approval history

### Reports
- **Generate**: HR analytics and reports
- **Export**: Data for analysis
- **View**: Trends and insights

### Settings
- **Configure**: HR settings and preferences
- **Manage**: System-wide configurations

---

## Common Tasks

### Create a New Employee
1. Go to **Employees** module
2. Click **Add New Employee** (if visible)
3. Fill in required fields:
   - First Name, Last Name
   - Email, Phone
   - Department, Position
   - Join Date
4. Click **Save**

### Request a Leave
1. Go to **Leaves** module
2. Click **Request New Leave**
3. Select:
   - Leave type (Vacation, Sick, etc.)
   - Start date and end date
   - Reason
4. Click **Submit**
5. Manager will approve/reject

### Process Payroll
1. Go to **Payroll** module
2. Click **Create Payroll Cycle**
3. Set:
   - Cycle name (e.g., "Jan 2024")
   - Start and end dates
   - Payment date
4. Click **Generate**
5. Review salary calculations
6. Click **Finalize**

### View Attendance
1. Go to **Attendance** module
2. Select date range
3. View all check-ins and work hours
4. Filter by department or employee

---

## Database Schema

### Core Tables

#### Employees
- Full employee information
- Department and position assignments
- Salary and banking details
- Contact and emergency info

#### Departments
- Department hierarchy
- Manager assignments
- Budget tracking

#### Positions
- Job titles and descriptions
- Salary grades (min/max)
- Department assignments

#### Attendance
- Daily check-in/check-out times
- Working hours
- Status (present/absent/leave/holiday)

#### Leave Management
- Leave types configuration
- Leave requests with approval workflow
- Leave balances per employee per year

#### Payroll
- Payroll cycles (monthly, bi-weekly, etc.)
- Salary calculations
- Allowances, deductions, taxes
- Payment status tracking

#### Performance
- Review periods and cycles
- Rating scales (1-5)
- Comments and goals
- Reviewer assignments

#### Audit & Notifications
- Complete audit trail of all changes
- User notifications
- System event logging

---

## Troubleshooting

### App Won't Start
**Error**: `Error: BETTER_AUTH_SECRET is not set`

**Solution**:
1. Go to Settings → Vars
2. Add `BETTER_AUTH_SECRET` variable
3. Restart dev server: `pnpm dev`

### Database Connection Error
**Error**: `Error connecting to database`

**Solution**:
1. Check DATABASE_URL is set (Settings → Vars)
2. Verify Neon project is active (Settings → Integrations)
3. Check Neon console for any alerts
4. Restart dev server

### Sign-up Not Working
**Error**: `Invalid origin` or form doesn't submit

**Solution**:
1. Clear browser cookies: Cmd+Shift+Delete (Mac) or Ctrl+Shift+Delete (Windows)
2. Hard refresh page: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
3. Restart dev server: Stop and run `pnpm dev` again

### Seed Data Won't Load
**Error**: Button doesn't work or data doesn't appear

**Solution**:
1. Check browser console (F12 → Console tab)
2. Wait 20-30 seconds (first seed takes time)
3. Reload page after completion
4. Try again if it fails

---

## Next Steps

1. **Explore the Demo Data**: Click "Seed Database" to see realistic sample data
2. **Customize for Your Company**: Update settings with your company info
3. **Create Users**: Add team members with appropriate roles
4. **Configure Leave Types**: Set up leave policies for your company
5. **Deploy to Vercel**: Push code to GitHub and deploy

---

## File Locations Reference

| What | Where |
|------|-------|
| Main app | `/app` |
| Dashboard pages | `/app/dashboard/*` |
| API routes | `/app/api` |
| Database setup | `/lib/db/schema.ts` |
| Auth config | `/lib/auth.ts` |
| Database client | `/lib/db/index.ts` |
| Seed script | `/app/actions/seed.ts` |
| Styles | `/app/globals.css` |
| Components | `/components` |

---

## Need Help?

### Resources
- **Next.js**: https://nextjs.org/docs
- **Drizzle ORM**: https://orm.drizzle.team
- **Better Auth**: https://www.better-auth.com
- **Neon**: https://neon.tech/docs
- **shadcn/ui**: https://ui.shadcn.com
- **Tailwind**: https://tailwindcss.com

### Common Issues
See the **Troubleshooting** section above for solutions to common problems.

---

**You're all set! Start exploring the HR & Payroll System now!** 🚀
