import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function ReportsPage() {
  const reports = [
    { name: 'Employee Summary Report', description: 'Overview of all employees by department' },
    { name: 'Attendance Report', description: 'Monthly and yearly attendance analytics' },
    { name: 'Leave Analysis', description: 'Leave usage and balance reports' },
    { name: 'Payroll Report', description: 'Detailed payroll and salary analysis' },
    { name: 'Performance Report', description: 'Employee performance ratings and reviews' },
    { name: 'Department Report', description: 'Department-wise employee and salary details' },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((report, idx) => (
          <Card key={idx} className="p-6">
            <h3 className="text-lg font-semibold mb-2">{report.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{report.description}</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">View</Button>
              <Button variant="outline" size="sm">Export</Button>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Custom Report Builder</h2>
        <p className="text-muted-foreground mb-4">
          Create custom reports by selecting metrics, filters, and date ranges.
        </p>
        <Button>Create Custom Report</Button>
      </Card>
    </div>
  )
}
