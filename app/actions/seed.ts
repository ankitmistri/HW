'use server'

import { db } from '@/lib/db'
import * as schema from '@/lib/db/schema'
import { faker } from '@faker-js/faker'

const departments = [
  { name: 'Engineering', description: 'Product development and software engineering' },
  { name: 'Sales', description: 'Sales and business development' },
  { name: 'Human Resources', description: 'HR and recruitment' },
  { name: 'Finance', description: 'Financial planning and accounting' },
  { name: 'Marketing', description: 'Marketing and communications' },
]

const positionTitles = {
  Engineering: [
    { title: 'Senior Software Engineer', salaryMin: 120000, salaryMax: 180000 },
    { title: 'Software Engineer', salaryMin: 80000, salaryMax: 120000 },
    { title: 'Junior Software Engineer', salaryMin: 50000, salaryMax: 80000 },
    { title: 'DevOps Engineer', salaryMin: 100000, salaryMax: 150000 },
  ],
  Sales: [
    { title: 'Sales Director', salaryMin: 130000, salaryMax: 200000 },
    { title: 'Sales Manager', salaryMin: 90000, salaryMax: 130000 },
    { title: 'Sales Executive', salaryMin: 60000, salaryMax: 100000 },
  ],
  'Human Resources': [
    { title: 'HR Director', salaryMin: 110000, salaryMax: 160000 },
    { title: 'HR Manager', salaryMin: 80000, salaryMax: 120000 },
    { title: 'HR Specialist', salaryMin: 50000, salaryMax: 80000 },
  ],
  Finance: [
    { title: 'Finance Manager', salaryMin: 100000, salaryMax: 150000 },
    { title: 'Accountant', salaryMin: 60000, salaryMax: 100000 },
    { title: 'Financial Analyst', salaryMin: 70000, salaryMax: 110000 },
  ],
  Marketing: [
    { title: 'Marketing Manager', salaryMin: 85000, salaryMax: 130000 },
    { title: 'Marketing Specialist', salaryMin: 55000, salaryMax: 90000 },
    { title: 'Content Creator', salaryMin: 45000, salaryMax: 75000 },
  ],
}

const leaveTypesData = [
  { name: 'Annual Leave', defaultDaysPerYear: 20, carryOverDays: 5 },
  { name: 'Sick Leave', defaultDaysPerYear: 10, carryOverDays: 0 },
  { name: 'Personal Leave', defaultDaysPerYear: 5, carryOverDays: 0 },
  { name: 'Maternity Leave', defaultDaysPerYear: 120, carryOverDays: 0 },
  { name: 'Paternity Leave', defaultDaysPerYear: 15, carryOverDays: 0 },
]

export async function seedDatabase() {
  try {
    console.log('[v0] Starting database seeding...')

    // Insert departments
    const deptMap: Record<string, number> = {}
    for (const dept of departments) {
      const result = await db
        .insert(schema.departments)
        .values({ name: dept.name, description: dept.description })
        .returning({ id: schema.departments.id })
      deptMap[dept.name] = result[0]!.id
      console.log(`[v0] Created department: ${dept.name}`)
    }

    // Insert positions
    const positionMap: Record<string, number> = {}
    for (const [deptName, positions] of Object.entries(positionTitles)) {
      const deptId = deptMap[deptName]!
      for (const pos of positions) {
        const result = await db
          .insert(schema.positions)
          .values({
            title: pos.title,
            departmentId: deptId,
            salaryMin: pos.salaryMin.toString(),
            salaryMax: pos.salaryMax.toString(),
          })
          .returning({ id: schema.positions.id })
        positionMap[pos.title] = result[0]!.id
      }
    }
    console.log(`[v0] Created ${Object.keys(positionMap).length} positions`)

    // Insert leave types
    const leaveTypeMap: Record<string, number> = {}
    for (const leave of leaveTypesData) {
      const result = await db
        .insert(schema.leaveTypes)
        .values({
          name: leave.name,
          defaultDaysPerYear: leave.defaultDaysPerYear,
          carryOverDays: leave.carryOverDays,
        })
        .returning({ id: schema.leaveTypes.id })
      leaveTypeMap[leave.name] = result[0]!.id
    }
    console.log('[v0] Created leave types')

    // Create 500+ employees in batches
    const employeeIds: number[] = []
    const baseYear = new Date().getFullYear()
    const batchSize = 50
    
    for (let batch = 0; batch < 11; batch++) {
      const employees = []
      const batchStart = batch * batchSize
      const batchEnd = Math.min((batch + 1) * batchSize, 550)

      for (let i = batchStart; i < batchEnd; i++) {
        const deptName = Object.keys(deptMap)[Math.floor(Math.random() * Object.keys(deptMap).length)]!
        const deptId = deptMap[deptName]!
        const deptPositions = Object.entries(positionTitles).find(([key]) => key === deptName)![1]
        const position = deptPositions[Math.floor(Math.random() * deptPositions.length)]!
        const positionId = positionMap[position.title]!

        const salary = Math.floor(Math.random() * (position.salaryMax - position.salaryMin) + position.salaryMin)
        const joinDate = new Date(
          baseYear - Math.floor(Math.random() * 5),
          Math.floor(Math.random() * 12),
          Math.floor(Math.random() * 28) + 1
        )

        employees.push({
          firstName: faker.person.firstName(),
          lastName: faker.person.lastName(),
          email: faker.internet.email(),
          phone: faker.phone.number(),
          dateOfBirth: faker.date.birthdate({ min: 1965, max: 2005 }),
          gender: Math.random() > 0.5 ? 'Male' : 'Female',
          address: faker.location.streetAddress(),
          city: faker.location.city(),
          state: faker.location.state({ abbreviated: false }),
          postalCode: faker.location.zipCode(),
          country: 'USA',
          departmentId: deptId,
          positionId: positionId,
          employmentType: Math.random() > 0.7 ? 'Permanent' : 'Contract',
          joinDate,
          status: 'active',
          salary: salary.toString(),
          baseSalary: salary.toString(),
          bankName: faker.company.name(),
          isActive: true,
        })
      }

      const results = await db
        .insert(schema.employees)
        .values(employees)
        .returning({ id: schema.employees.id })
      
      results.forEach(r => employeeIds.push(r.id))
      console.log(`[v0] Created batch ${batch + 1}/11: ${results.length} employees`)
    }

    console.log(`[v0] Total employees created: ${employeeIds.length}`)

    // Add leave balances
    const leaveBalances = []
    for (const empId of employeeIds) {
      for (const [leaveName, leaveTypeId] of Object.entries(leaveTypeMap)) {
        const leaveData = leaveTypesData.find(l => l.name === leaveName)!
        leaveBalances.push({
          employeeId: empId,
          leaveTypeId,
          year: baseYear,
          allocatedDays: leaveData.defaultDaysPerYear.toString(),
          usedDays: '0',
          carryOverDays: '0',
          remainingDays: leaveData.defaultDaysPerYear.toString(),
        })
      }
    }
    
    // Insert in batches
    for (let i = 0; i < leaveBalances.length; i += 100) {
      await db.insert(schema.leaveBalances).values(leaveBalances.slice(i, i + 100))
    }
    console.log('[v0] Created leave balances')

    // Create payroll cycle
    const currentDate = new Date()
    const payrollStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1)
    const payrollEnd = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0)
    const paymentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 5)

    const cycle = await db
      .insert(schema.payrollCycles)
      .values({
        name: `Payroll Cycle - ${payrollStart.toLocaleDateString()}`,
        startDate: payrollStart,
        endDate: payrollEnd,
        paymentDate,
        status: 'draft',
        totalEmployees: employeeIds.length,
      })
      .returning({ id: schema.payrollCycles.id })

    console.log(`[v0] Created payroll cycle: ${cycle[0]?.id}`)
    console.log('[v0] ✅ Database seeding completed successfully!')

    return { success: true, message: 'Database seeded successfully' }
  } catch (error) {
    console.error('[v0] Seeding error:', error)
    throw error
  }
}
