# Quick Reference Guide

## ⚡ 60-Second Setup

```bash
# 1. Install
pnpm install

# 2. Set environment (Settings → Vars):
# DATABASE_URL = (auto-set by Neon)
# BETTER_AUTH_SECRET = openssl rand -base64 32

# 3. Run
pnpm dev

# 4. Open
http://localhost:3000

# 5. Sign up & explore!
```

---

## 🔗 Key URLs

| URL | Purpose |
|-----|---------|
| `http://localhost:3000` | Main app |
| `http://localhost:3000/sign-up` | Create account |
| `http://localhost:3000/sign-in` | Login |
| `http://localhost:3000/dashboard` | Main interface |
| `https://console.neon.tech` | Database management |
| `https://vercel.com` | Deployment |

---

## 📁 Important Files

| File | Edit for |
|------|----------|
| `lib/db/schema.ts` | Database tables |
| `lib/auth.ts` | Auth config |
| `app/dashboard/page.tsx` | Dashboard home |
| `app/globals.css` | Global styles |
| `tailwind.config.js` | Tailwind config |
| `package.json` | Dependencies |

---

## 🎯 Common Tasks

### Start Dev Server
```bash
pnpm dev
```

### Add Dependencies
```bash
pnpm add package-name
```

### Create New Page
```
app/dashboard/new-module/page.tsx
```

### Add Database Table
1. Update `lib/db/schema.ts`
2. Run SQL in Neon console
3. Use in code with Drizzle

### Database Query
```typescript
import { db } from '@/lib/db'
import { employees } from '@/lib/db/schema'

const emps = await db.select().from(employees)
```

---

## 🔐 Environment Variables

| Variable | Required | Where |
|----------|----------|-------|
| `DATABASE_URL` | Yes | Neon console |
| `BETTER_AUTH_SECRET` | Yes | Generate & set in Vars |
| `BETTER_AUTH_URL` | No | Auto-configured |

**Set variables in Settings → Vars**

---

## 📊 Modules Reference

```
Dashboard        → Overview & KPIs
Employees        → Employee records
Organization     → Departments & positions
Attendance       → Check-in tracking
Leaves           → Leave requests
Payroll          → Salary processing
Performance      → Reviews & ratings
Approvals        → Workflow approvals
Reports          → Analytics
Settings         → Configuration
```

---

## 🚀 Deploy to Vercel

1. Push code to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Import GitHub repo
5. Add environment variables
6. Deploy!

---

## 🐛 Troubleshooting

| Error | Solution |
|-------|----------|
| `BETTER_AUTH_SECRET not found` | Add to Vars (Settings) |
| `Database connection failed` | Check DATABASE_URL in Vars |
| `Sign-up not working` | Clear cookies, hard refresh |
| `Tables don't exist` | Check Neon console |
| `500 error on deploy` | Check Vercel logs |

---

## 📚 Learn More

- **Setup**: `SETUP.md`
- **Getting Started**: `GETTING_STARTED.md`
- **Deploy**: `DEPLOYMENT.md`
- **Overview**: `PROJECT_SUMMARY.md`

---

## 🎓 Code Patterns

### Query Database
```typescript
import { db } from '@/lib/db'
import { employees, eq } from '@/lib/db/schema'

// Get all
const all = await db.select().from(employees)

// Filter
const active = await db
  .select()
  .from(employees)
  .where(eq(employees.isActive, true))
```

### Use Server Action
```typescript
'use server'

import { db } from '@/lib/db'

export async function createEmployee(data: any) {
  return await db.insert(employees).values(data)
}
```

### Use Auth
```typescript
import { auth } from '@/lib/auth'

const session = await auth.api.getSession({ headers })
if (!session?.user) {
  redirect('/sign-in')
}
```

### Create Component
```typescript
'use client'

import { Button } from '@/components/ui/button'

export default function MyComponent() {
  return <Button>Click me</Button>
}
```

---

## 🔧 Useful Commands

```bash
# Development
pnpm dev                    # Start dev server
pnpm build                  # Build for production
pnpm start                  # Run production build
pnpm lint                   # Check code quality

# Dependencies
pnpm add <package>         # Install package
pnpm remove <package>      # Remove package
pnpm update                # Update all packages

# Git
git add .                  # Stage changes
git commit -m "message"    # Commit
git push                   # Push to GitHub
```

---

## 💡 Quick Tips

1. **Database**: Always run SQL one statement at a time in Neon
2. **Auth**: Keep BETTER_AUTH_SECRET secret in production
3. **Styling**: Use Tailwind classes, not custom CSS
4. **Components**: Use shadcn/ui for UI elements
5. **Performance**: Use server actions for database queries
6. **Deployment**: Push to GitHub, Vercel auto-deploys

---

## 📞 Get Help

1. Check documentation files (SETUP.md, GETTING_STARTED.md)
2. Review code examples in the project
3. Check GitHub issues if stuck
4. Use browser DevTools (F12) to debug
5. Check Vercel/Neon dashboards for errors

---

**Happy building! 🚀**
