import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { db } from '@/lib/db'
import * as schema from '@/lib/db/schema'

export default async function AttendancePage() {
  const attendance = await db
    .select()
    .from(schema.attendance)
    .orderBy(schema.attendance.date)
    .limit(50)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Attendance Tracking</h1>
        <Button>Mark Attendance</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Present Today</p>
          <p className="text-2xl font-bold">--</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Absent Today</p>
          <p className="text-2xl font-bold">--</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">On Leave</p>
          <p className="text-2xl font-bold">--</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Late</p>
          <p className="text-2xl font-bold">--</p>
        </Card>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Check-in</TableHead>
                <TableHead>Check-out</TableHead>
                <TableHead>Working Hours</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendance.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    No attendance records found.
                  </TableCell>
                </TableRow>
              ) : (
                attendance.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">Employee {record.employeeId}</TableCell>
                    <TableCell>{record.date?.toLocaleDateString()}</TableCell>
                    <TableCell>{record.checkInTime?.toString() || '--'}</TableCell>
                    <TableCell>{record.checkOutTime?.toString() || '--'}</TableCell>
                    <TableCell>{record.workingHours?.toString() || '--'} hrs</TableCell>
                    <TableCell>{record.status}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  )
}
