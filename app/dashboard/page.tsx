import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { db } from '@/lib/db'
import * as schema from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { seedDatabase } from '@/app/actions/seed'
import Link from 'next/link'

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  
  if (!session?.user) {
    redirect('/sign-in')
  }

  // Get statistics
  const [employeeCount, departmentCount, leaveTypeCount, payrollCycleCount] = await Promise.all([
    db.select({ count: schema.employees.id }).from(schema.employees),
    db.select({ count: schema.departments.id }).from(schema.departments),
    db.select({ count: schema.leaveTypes.id }).from(schema.leaveTypes),
    db.select({ count: schema.payrollCycles.id }).from(schema.payrollCycles),
  ])

  const stats = [
    { label: 'Total Employees', value: employeeCount.length > 0 ? employeeCount[0] : 0 },
    { label: 'Departments', value: departmentCount.length > 0 ? departmentCount[0] : 0 },
    { label: 'Leave Types', value: leaveTypeCount.length > 0 ? leaveTypeCount[0] : 0 },
    { label: 'Payroll Cycles', value: payrollCycleCount.length > 0 ? payrollCycleCount[0] : 0 },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          Welcome back! Here&apos;s an overview of your HR system.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-6">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              <p className="text-3xl font-bold text-foreground">
                {typeof stat.value === 'object' ? stat.value.count : stat.value}
              </p>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="p-6">
            <h3 className="font-semibold mb-4">Employee Management</h3>
            <p className="text-sm text-muted-foreground mb-4">Manage employee records and information</p>
            <Link href="/dashboard/employees">
              <Button variant="outline" className="w-full">View Employees</Button>
            </Link>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-4">Attendance Tracking</h3>
            <p className="text-sm text-muted-foreground mb-4">Monitor employee attendance records</p>
            <Link href="/dashboard/attendance">
              <Button variant="outline" className="w-full">View Attendance</Button>
            </Link>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-4">Leave Management</h3>
            <p className="text-sm text-muted-foreground mb-4">Handle leave requests and balances</p>
            <Link href="/dashboard/leaves">
              <Button variant="outline" className="w-full">Manage Leaves</Button>
            </Link>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-4">Payroll Processing</h3>
            <p className="text-sm text-muted-foreground mb-4">Process and manage payroll cycles</p>
            <Link href="/dashboard/payroll">
              <Button variant="outline" className="w-full">View Payroll</Button>
            </Link>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-4">Performance Reviews</h3>
            <p className="text-sm text-muted-foreground mb-4">Conduct employee performance reviews</p>
            <Link href="/dashboard/performance">
              <Button variant="outline" className="w-full">View Reviews</Button>
            </Link>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-4">Organization Structure</h3>
            <p className="text-sm text-muted-foreground mb-4">View departments and positions</p>
            <Link href="/dashboard/organization">
              <Button variant="outline" className="w-full">View Organization</Button>
            </Link>
          </Card>
        </div>
      </div>

      {/* Seed Data Section */}
      {employeeCount.length === 0 || (employeeCount[0] && 'count' in employeeCount[0] && employeeCount[0].count === 0) ? (
        <Card className="p-6 bg-blue-50 border-blue-200">
          <h3 className="font-semibold mb-4 text-blue-900">Initialize Demo Data</h3>
          <p className="text-sm text-blue-800 mb-4">
            The database is currently empty. Click below to seed comprehensive demo data with 500+ employees, departments, and historical records.
          </p>
          <form action={seedDatabase}>
            <Button className="w-full">Seed Database with Demo Data</Button>
          </form>
        </Card>
      ) : null}

      {/* System Features */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">System Features</h2>
        <Card className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Core Modules (All 12)</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>✓ Dashboard & Analytics</li>
                <li>✓ Employee Management</li>
                <li>✓ Organization Structure</li>
                <li>✓ Attendance Tracking</li>
                <li>✓ Leave Management</li>
                <li>✓ Payroll Processing</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Advanced Features</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>✓ Performance Reviews</li>
                <li>✓ Approval Workflows</li>
                <li>✓ Reports & Analytics</li>
                <li>✓ Audit Logging</li>
                <li>✓ Document Management</li>
                <li>✓ Notifications</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
