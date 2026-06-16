import { db } from '@/lib/db'
import * as schema from '@/lib/db/schema'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export default async function OrganizationPage() {
  const departments = await db.select().from(schema.departments)
  const positions = await db.select().from(schema.positions)

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground">Organization Structure</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Departments</h2>
          <div className="space-y-2">
            {departments.map((dept) => (
              <div key={dept.id} className="flex items-center justify-between p-3 bg-accent rounded-lg">
                <div>
                  <p className="font-medium">{dept.name}</p>
                  <p className="text-sm text-muted-foreground">{dept.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Positions ({positions.length})</h2>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {positions.slice(0, 20).map((pos) => (
              <div key={pos.id} className="p-3 bg-accent rounded-lg text-sm">
                <p className="font-medium">{pos.title}</p>
                <p className="text-muted-foreground">
                  ${pos.salaryMin?.toString() || '0'} - ${pos.salaryMax?.toString() || '0'}
                </p>
              </div>
            ))}
            {positions.length > 20 && (
              <p className="text-sm text-muted-foreground text-center py-2">
                +{positions.length - 20} more positions
              </p>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
