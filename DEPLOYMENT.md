# Deployment Guide

Deploy your HR & Payroll System to Vercel with one click!

## Prerequisites

- [GitHub account](https://github.com) (free)
- [Vercel account](https://vercel.com) (free)
- Your code pushed to a GitHub repository

---

## Option 1: Deploy via v0 (Easiest)

### 1. Save Your Code
1. In v0, click the **three dots** (top right)
2. Select **"Publish"**
3. Follow the prompts to connect GitHub and Vercel
4. Your app will deploy automatically!

---

## Option 2: Deploy via Vercel Dashboard

### Step 1: Push Code to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial HR/Payroll System commit"

# Add GitHub remote and push
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to https://vercel.com
2. Click **"New Project"**
3. Click **"Import from GitHub"**
4. Find and select your repository
5. Click **"Import"**

### Step 3: Configure Environment Variables

In the Vercel project settings:

1. Go to **Settings** → **Environment Variables**
2. Add these variables:

```
DATABASE_URL = postgresql://user:password@db.neon.tech/dbname
BETTER_AUTH_SECRET = (your 32-char secret from openssl rand -base64 32)
BETTER_AUTH_URL = (leave empty - auto-configured)
```

**Get DATABASE_URL from Neon:**
1. Go to https://console.neon.tech
2. Select your project
3. Click **"Connection string"**
4. Copy the **Pooled connection** string
5. Paste into Vercel as `DATABASE_URL`

### Step 4: Deploy

1. Click **"Deploy"**
2. Vercel will build and deploy your app
3. You'll get a live URL like: `https://your-app.vercel.app`

---

## Post-Deployment Checklist

- [ ] Visit your live URL
- [ ] Test sign-up/sign-in flow
- [ ] Click "Seed Database" if desired
- [ ] Verify all modules load correctly
- [ ] Test a few features (employees, attendance, etc.)

---

## Environment Variables Reference

| Variable | Description | Where to Get |
|----------|-------------|--------------|
| `DATABASE_URL` | PostgreSQL connection string | Neon console → Connection string |
| `BETTER_AUTH_SECRET` | Auth secret key | Generate: `openssl rand -base64 32` |
| `BETTER_AUTH_URL` | Optional - leave empty | Auto-configured from deployment URL |

---

## Troubleshooting Deployment

### Build Fails with "DATABASE_URL not found"

**Solution**:
1. Go to Vercel project → **Settings** → **Environment Variables**
2. Verify `DATABASE_URL` is set
3. Trigger a new deployment: **Deployments** → **Redeploy**

### Site Shows 500 Error

**Solution**:
1. Check Vercel function logs: **Deployments** → Click latest → **Logs**
2. Look for database connection errors
3. Verify all environment variables are set
4. Check Neon console for any alerts or issues

### Authentication Not Working

**Solution**:
1. Verify `BETTER_AUTH_SECRET` is set (exactly 32 chars)
2. Clear browser cookies for the domain
3. Hard refresh page (Cmd+Shift+R or Ctrl+Shift+R)
4. Check browser console for errors (F12)

### Database Connection Timeout

**Solution**:
1. Go to Neon console
2. Check if your project is **active**
3. Verify connection string is correct
4. If using free tier, ensure queries are optimized
5. Check network tab in DevTools for actual errors

---

## Custom Domain (Optional)

### Add Custom Domain to Vercel

1. Go to Vercel project → **Settings** → **Domains**
2. Enter your domain (e.g., hr.yourcompany.com)
3. Follow DNS configuration steps
4. Wait for DNS propagation (up to 48 hours)

### Update Auth Configuration

If using a custom domain, update in your Neon environment variables:

```
BETTER_AUTH_URL = https://hr.yourcompany.com
```

---

## Monitoring & Maintenance

### View Logs

1. Go to Vercel project → **Deployments**
2. Click the deployment you want to check
3. Go to **Logs** tab
4. Search for errors or warnings

### Check Database

1. Go to https://console.neon.tech
2. Select your project
3. Go to **SQL Editor**
4. Run monitoring queries:
   ```sql
   -- Check connection count
   SELECT datname, usename, count(*) FROM pg_stat_activity GROUP BY datname, usename;
   
   -- Check database size
   SELECT pg_size_pretty(pg_database_size(datname)) as db_size FROM pg_database WHERE datname = 'your_db';
   ```

### Performance

- Use Vercel Analytics to monitor performance
- Check Neon Dashboard for slow queries
- Optimize database indexes if needed

---

## Scaling Tips

### For Growing User Base

1. **Database**: Neon auto-scales, no action needed
2. **Functions**: Vercel auto-scales serverless functions
3. **Storage**: Increase connection pool in Neon if needed

### Cost Optimization

- Use Vercel's free tier for testing
- Pay per use - only charged when deployed
- Monitor database usage in Neon console
- Set up Neon alerts for unusual activity

---

## Rollback to Previous Version

If deployment breaks:

1. Go to Vercel → **Deployments**
2. Find the last working deployment
3. Click the three dots → **Redeploy**
4. Deployment will use previous commit

---

## CI/CD with GitHub

Vercel automatically deploys on every push to main:

1. Push changes to GitHub
2. GitHub Actions trigger
3. Vercel builds and deploys
4. See status in Vercel Deployments tab
5. Visit your live URL to see changes

### Preview Deployments

Every pull request gets a preview deployment:
1. Open a PR on GitHub
2. Vercel creates a preview URL
3. Share the preview URL for testing
4. Merge PR to deploy to production

---

## Database Backups

### Automatic Backups
Neon automatically backs up your database.

### Manual Backup
To export data:

```bash
# Connect to Neon and backup
pg_dump postgresql://user:password@db.neon.tech/dbname > backup.sql
```

### Restore Backup
```bash
psql postgresql://user:password@db.neon.tech/dbname < backup.sql
```

---

## Need Help?

- **Vercel Docs**: https://vercel.com/docs
- **Neon Docs**: https://neon.tech/docs
- **Next.js Deploy**: https://nextjs.org/docs/app/building-your-application/deploying
- **Support**: Contact your platform support

---

**Your HR & Payroll System is now live!** 🚀

For questions about the deployment, check Vercel's excellent documentation or contact their support team.
