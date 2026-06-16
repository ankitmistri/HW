import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { db } from '@/lib/db'
import * as schema from '@/lib/db/schema'

export default async function SettingsPage() {
  const settings = await db.select().from(schema.hrSettings).limit(20)

  const categories = [
    {
      title: 'Company Settings',
      items: [
        { label: 'Company Name', value: 'company_name', type: 'text' },
        { label: 'Company Email', value: 'company_email', type: 'email' },
        { label: 'Financial Year Start', value: 'fy_start', type: 'month' },
      ],
    },
    {
      title: 'Payroll Settings',
      items: [
        { label: 'Default Salary Cycle', value: 'salary_cycle', type: 'select' },
        { label: 'Tax Calculation Method', value: 'tax_method', type: 'select' },
        { label: 'Default Payment Method', value: 'payment_method', type: 'select' },
      ],
    },
    {
      title: 'Attendance Settings',
      items: [
        { label: 'Working Hours Per Day', value: 'working_hours', type: 'number' },
        { label: 'Late Mark Time', value: 'late_mark_time', type: 'time' },
        { label: 'Early Exit Time', value: 'early_exit_time', type: 'time' },
      ],
    },
    {
      title: 'Leave Settings',
      items: [
        { label: 'Financial Year for Leave', value: 'leave_fy', type: 'select' },
        { label: 'Leave Encashment Allowed', value: 'encashment', type: 'boolean' },
        { label: 'Maximum Carry Forward Days', value: 'max_carryover', type: 'number' },
      ],
    },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground">System Settings</h1>

      <div className="space-y-6">
        {categories.map((category, idx) => (
          <Card key={idx} className="p-6">
            <h2 className="text-xl font-semibold mb-4">{category.title}</h2>
            <div className="space-y-4">
              {category.items.map((item, itemIdx) => (
                <div key={itemIdx} className="flex items-center justify-between p-3 bg-accent rounded-lg">
                  <label className="font-medium">{item.label}</label>
                  <div className="text-sm text-muted-foreground">
                    {settings.find(s => s.settingKey === item.value)?.settingValue || 'Not configured'}
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full mt-4">Edit {category.title}</Button>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6 bg-red-50 border-red-200">
        <h2 className="text-lg font-semibold text-red-900 mb-2">Danger Zone</h2>
        <p className="text-sm text-red-800 mb-4">
          Irreversible actions that may affect your entire system
        </p>
        <Button variant="destructive">Reset All Data</Button>
      </Card>
    </div>
  )
}
