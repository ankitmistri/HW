import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { db } from '@/lib/db'
import * as schema from '@/lib/db/schema'

export default async function LeavesPage() {
  const leaveTypes = await db.select().from(schema.leaveTypes)
  const leaveRequests = await db
    .select()
    .from(schema.leaveRequests)
    .limit(50)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Leave Management</h1>
        <Button>Apply for Leave</Button>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Leave Types</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {leaveTypes.map((type) => (
            <Card key={type.id} className="p-4">
              <h3 className="font-semibold mb-2">{type.name}</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>Days/Year: {type.defaultDaysPerYear}</p>
                <p>Carry Over: {type.carryOverDays} days</p>
                <p>Approval Required: {type.requiresApproval ? 'Yes' : 'No'}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Card>
        <div className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Leave Requests</h2>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Leave Type</TableHead>
                  <TableHead>From Date</TableHead>
                  <TableHead>To Date</TableHead>
                  <TableHead>Days</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leaveRequests.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No leave requests found.
                    </TableCell>
                  </TableRow>
                ) : (
                  leaveRequests.map((req) => (
                    <TableRow key={req.id}>
                      <TableCell className="font-medium">Employee {req.employeeId}</TableCell>
                      <TableCell>{req.leaveTypeId}</TableCell>
                      <TableCell>{req.startDate?.toLocaleDateString()}</TableCell>
                      <TableCell>{req.endDate?.toLocaleDateString()}</TableCell>
                      <TableCell>{req.numberOfDays?.toString() || '--'}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded text-sm ${
                          req.status === 'approved' ? 'bg-green-100 text-green-800' :
                          req.status === 'rejected' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {req.status}
                        </span>
                      </TableCell>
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
