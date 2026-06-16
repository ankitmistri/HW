import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { db } from '@/lib/db'
import * as schema from '@/lib/db/schema'

export default async function ApprovalsPage() {
  const approvals = await db.select().from(schema.approvals).limit(50)
  const pendingApprovals = approvals.filter(a => a.status === 'pending')

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground">Approvals & Workflows</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="text-2xl font-bold">{pendingApprovals.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Approved</p>
          <p className="text-2xl font-bold">{approvals.filter(a => a.status === 'approved').length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Rejected</p>
          <p className="text-2xl font-bold">{approvals.filter(a => a.status === 'rejected').length}</p>
        </Card>
      </div>

      <Card>
        <div className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">All Approval Requests</h2>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Employee</TableHead>
                  <TableHead>Requested By</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {approvals.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                      No approval requests found.
                    </TableCell>
                  </TableRow>
                ) : (
                  approvals.map((approval) => (
                    <TableRow key={approval.id}>
                      <TableCell className="font-medium">{approval.type}</TableCell>
                      <TableCell>Employee {approval.employeeId}</TableCell>
                      <TableCell>{approval.requestedBy || '-'}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded text-sm ${
                          approval.status === 'approved' ? 'bg-green-100 text-green-800' :
                          approval.status === 'rejected' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {approval.status}
                        </span>
                      </TableCell>
                      <TableCell>{approval.createdAt?.toLocaleDateString()}</TableCell>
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
