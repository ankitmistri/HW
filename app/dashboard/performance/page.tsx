import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { db } from '@/lib/db'
import * as schema from '@/lib/db/schema'

export default async function PerformancePage() {
  const reviews = await db.select().from(schema.performanceReviews).limit(50)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Performance Reviews</h1>
        <Button>Create Review</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Total Reviews</p>
          <p className="text-2xl font-bold">{reviews.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Completed</p>
          <p className="text-2xl font-bold">{reviews.filter(r => r.status === 'submitted').length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="text-2xl font-bold">{reviews.filter(r => r.status === 'draft').length}</p>
        </Card>
      </div>

      <Card>
        <div className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Performance Reviews</h2>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Reviewer</TableHead>
                  <TableHead>Period</TableHead>
                  <TableHead>Overall Rating</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reviews.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                      No performance reviews found.
                    </TableCell>
                  </TableRow>
                ) : (
                  reviews.map((review) => (
                    <TableRow key={review.id}>
                      <TableCell className="font-medium">Employee {review.employeeId}</TableCell>
                      <TableCell>Employee {review.reviewerEmployeeId}</TableCell>
                      <TableCell>
                        {review.reviewPeriodStart?.toLocaleDateString()} -{' '}
                        {review.reviewPeriodEnd?.toLocaleDateString()}
                      </TableCell>
                      <TableCell className="font-semibold">{review.overallRating?.toString() || '-'}/5</TableCell>
                      <TableCell>{review.status}</TableCell>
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
