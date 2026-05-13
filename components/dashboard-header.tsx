'use client'

import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import Link from 'next/link'

export function DashboardHeader() {
  const { user, logout } = useAuth()

  return (
    <header className="border-b border-slate-200 bg-white sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">HS</span>
          </div>
          <span className="text-xl font-bold text-slate-900">Hardware Support</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          <Link
            href="/dashboard"
            className="text-slate-600 hover:text-slate-900 font-medium"
          >
            Dashboard
          </Link>
          <Link
            href="/entries"
            className="text-slate-600 hover:text-slate-900 font-medium"
          >
            Entries
          </Link>
          {user?.role === 'admin' && (
            <>
              <Link
                href="/admin/master-data"
                className="text-slate-600 hover:text-slate-900 font-medium"
              >
                Master Data
              </Link>
              <Link
                href="/admin/users"
                className="text-slate-600 hover:text-slate-900 font-medium"
              >
                Users
              </Link>
            </>
          )}
        </nav>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-10 h-10 rounded-full p-0">
              {user?.full_name?.charAt(0).toUpperCase()}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <div className="px-2 py-1.5 text-sm">
              <p className="font-semibold text-slate-900">{user?.full_name}</p>
              <p className="text-slate-500">{user?.email}</p>
              <p className="text-xs text-slate-500 capitalize mt-1">{user?.role}</p>
            </div>
            <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
