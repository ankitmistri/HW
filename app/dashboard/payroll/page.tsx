import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { db } from '@/lib/db'
import * as schema from '@/lib/db/schema'

export default async function PayrollPage() {
  const payrollCycles = await db.select().from(schema.payrollCycles).limit(20)
  const payrollDetails = await db.select().from(schema.payrollDetails).limit(50)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Payroll Management</h1>
        <Button>Create Payroll Cycle</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Active Cycles</p>
          <p className="text-2xl font-bold">{payrollCycles.filter(c => c.status === 'draft').length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Processed</p>
          <p className="text-2xl font-bold">{payrollCycles.filter(c => c.status === 'processed').length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Total Payroll Cycles</p>
          <p className="text-2xl font-bold">{payrollCycles.length}</p>
        </Card>
      </div>

      <Card>
        <div className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Payroll Cycles</h2>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead>Payment Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Employees</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payrollCycles.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No payroll cycles found.
                    </TableCell>
                  </TableRow>
                ) : (
                  payrollCycles.map((cycle) => (
                    <TableRow key={cycle.id}>
                      <TableCell className="font-medium">{cycle.name}</TableCell>
                      <TableCell>{cycle.startDate?.toLocaleDateString()}</TableCell>
                      <TableCell>{cycle.endDate?.toLocaleDateString()}</TableCell>
                      <TableCell>{cycle.paymentDate?.toLocaleDateString()}</TableCell>
                      <TableCell>{cycle.status}</TableCell>
                      <TableCell>{cycle.totalEmployees || '-'}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </Card>

      <Card>
        <div className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Recent Payroll Details</h2>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Base Salary</TableHead>
                  <TableHead>Deductions</TableHead>
                  <TableHead>Net Salary</TableHead>
                  <TableHead>Payment Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payrollDetails.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                      No payroll details found.
                    </TableCell>
                  </TableRow>
                ) : (
                  payrollDetails.map((detail) => (
                    <TableRow key={detail.id}>
                      <TableCell className="font-medium">Employee {detail.employeeId}</TableCell>
                      <TableCell>${detail.baseSalary?.toString() || '0'}</TableCell>
                      <TableCell>${detail.deductions?.toString() || '0'}</TableCell>
                      <TableCell className="font-semibold">${detail.netSalary?.toString() || '0'}</TableCell>
                      <TableCell>{detail.paymentStatus}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </Card>
    </div>
  )
}
