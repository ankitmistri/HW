'use client'

import { ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

const navItems = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Employees', href: '/dashboard/employees' },
  { label: 'Organization', href: '/dashboard/organization' },
  { label: 'Attendance', href: '/dashboard/attendance' },
  { label: 'Leave Management', href: '/dashboard/leaves' },
  { label: 'Payroll', href: '/dashboard/payroll' },
  { label: 'Performance', href: '/dashboard/performance' },
  { label: 'Approvals', href: '/dashboard/approvals' },
  { label: 'Reports', href: '/dashboard/reports' },
  { label: 'Settings', href: '/dashboard/settings' },
]

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter()

  const handleLogout = async () => {
    await authClient.signOut()
    router.push('/sign-in')
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">HR System</h1>
          <p className="text-sm text-muted-foreground">Employee & Payroll Management</p>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-4 py-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-border">
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full"
          >
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        <header className="border-b border-border bg-card p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Welcome to HR & Payroll System</h2>
            <div className="text-sm text-muted-foreground">
              Version 1.0 | Comprehensive HR Management Platform
            </div>
          </div>
        </header>
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  )
}
