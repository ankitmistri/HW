'use client'

import { DashboardHeader } from '@/components/dashboard-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Welcome, {user?.full_name}
          </h1>
          <p className="text-slate-600 mt-2">
            Manage your hardware support entries and track issues.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Create Entry</CardTitle>
              <CardDescription>Log a new hardware support issue</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/entries/new">
                <Button className="w-full">New Entry</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>View Entries</CardTitle>
              <CardDescription>See your support entries</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/entries">
                <Button variant="outline" className="w-full">
                  View Entries
                </Button>
              </Link>
            </CardContent>
          </Card>

          {user?.role === 'admin' && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Master Data</CardTitle>
                  <CardDescription>Manage products and categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href="/admin/master-data">
                    <Button variant="outline" className="w-full">
                      Manage Data
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>Manage system users</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href="/admin/users">
                    <Button variant="outline" className="w-full">
                      Users
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Analytics</CardTitle>
                  <CardDescription>View support metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href="/admin/analytics">
                    <Button variant="outline" className="w-full">
                      Analytics
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </>
          )}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Getting Started</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-700">
            <p>
              • Create a new support entry to log hardware issues
            </p>
            <p>
              • Track the status of your entries from new to resolved
            </p>
            {user?.role === 'admin' && (
              <>
                <p>
                  • Manage master data (products, categories, variants, features)
                </p>
                <p>
                  • Monitor analytics and generate reports
                </p>
                <p>
                  • Manage team users and roles
                </p>
              </>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
