#!/usr/bin/env node
import pg from 'pg';
import { faker } from '@faker-js/faker';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
});

// Sample data generators
const departments = [
  { name: 'Engineering', description: 'Product development and software engineering' },
  { name: 'Sales', description: 'Sales and business development' },
  { name: 'Human Resources', description: 'HR and recruitment' },
  { name: 'Finance', description: 'Financial planning and accounting' },
  { name: 'Marketing', description: 'Marketing and communications' },
];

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
};

const leaveTypesData = [
  { name: 'Annual Leave', defaultDaysPerYear: 20, carryOverDays: 5 },
  { name: 'Sick Leave', defaultDaysPerYear: 10, carryOverDays: 0 },
  { name: 'Personal Leave', defaultDaysPerYear: 5, carryOverDays: 0 },
  { name: 'Maternity Leave', defaultDaysPerYear: 120, carryOverDays: 0 },
  { name: 'Paternity Leave', defaultDaysPerYear: 15, carryOverDays: 0 },
];

async function seed() {
  const client = await pool.connect();
  
  try {
    console.log('Starting database seeding...');
    
    // Insert departments
    const deptIds = {};
    for (const dept of departments) {
      const result = await client.query(
        'INSERT INTO departments (name, description) VALUES ($1, $2) RETURNING id',
        [dept.name, dept.description]
      );
      deptIds[dept.name] = result.rows[0].id;
      console.log(`Created department: ${dept.name} (ID: ${result.rows[0].id})`);
    }
    
    // Insert positions
    const positionIds = {};
    for (const [deptName, positions] of Object.entries(positionTitles)) {
      const deptId = deptIds[deptName];
      for (const pos of positions) {
        const result = await client.query(
          'INSERT INTO positions (title, "departmentId", "salaryMin", "salaryMax") VALUES ($1, $2, $3, $4) RETURNING id',
          [pos.title, deptId, pos.salaryMin, pos.salaryMax]
        );
        positionIds[pos.title] = result.rows[0].id;
      }
    }
    console.log(`Created ${Object.keys(positionIds).length} positions`);
    
    // Insert leave types
    const leaveTypeIds = {};
    for (const leave of leaveTypesData) {
      const result = await client.query(
        'INSERT INTO leave_types (name, "defaultDaysPerYear", "carryOverDays") VALUES ($1, $2, $3) RETURNING id',
        [leave.name, leave.defaultDaysPerYear, leave.carryOverDays]
      );
      leaveTypeIds[leave.name] = result.rows[0].id;
    }
    console.log('Created leave types');
    
    // Create 500+ employees
    const employeeIds = [];
    const baseYear = new Date().getFullYear();
    
    for (let i = 0; i < 550; i++) {
      const deptName = Object.keys(deptIds)[Math.floor(Math.random() * Object.keys(deptIds).length)];
      const deptId = deptIds[deptName];
      
      const deptPositions = Object.entries(positionTitles).find(([key]) => key === deptName)[1];
      const position = deptPositions[Math.floor(Math.random() * deptPositions.length)];
      const positionId = positionIds[position.title];
      
      const salary = Math.floor(Math.random() * (position.salaryMax - position.salaryMin) + position.salaryMin);
      const joinDate = new Date(baseYear - Math.floor(Math.random() * 5), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
      
      const result = await client.query(
        `INSERT INTO employees 
        ("firstName", "lastName", email, phone, "dateOfBirth", gender, address, city, state, "postalCode", country, "departmentId", "positionId", "employmentType", "joinDate", status, salary, "baseSalary", "bankName", "isActive")
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20) RETURNING id`,
        [
          faker.person.firstName(),
          faker.person.lastName(),
          faker.internet.email(),
          faker.phone.number(),
          faker.date.birthdate({ min: 1965, max: 2005 }),
          Math.random() > 0.5 ? 'Male' : 'Female',
          faker.location.streetAddress(),
          faker.location.city(),
          faker.location.state({ abbreviated: false }),
          faker.location.zipCode(),
          'USA',
          deptId,
          positionId,
          Math.random() > 0.7 ? 'Permanent' : 'Contract',
          joinDate.toISOString().split('T')[0],
          'active',
          salary,
          salary,
          faker.company.name(),
          true,
        ]
      );
      
      employeeIds.push(result.rows[0].id);
      
      if ((i + 1) % 100 === 0) {
        console.log(`Created ${i + 1} employees...`);
      }
    }
    console.log(`Total employees created: ${employeeIds.length}`);
    
    // Add leave balances for each employee
    for (const empId of employeeIds) {
      for (const [leaveName, leaveTypeId] of Object.entries(leaveTypeIds)) {
        const leaveData = leaveTypesData.find(l => l.name === leaveName);
        await client.query(
          'INSERT INTO leave_balances ("employeeId", "leaveTypeId", year, "allocatedDays", "usedDays", "remainingDays") VALUES ($1, $2, $3, $4, $5, $6)',
          [empId, leaveTypeId, baseYear, leaveData.defaultDaysPerYear, 0, leaveData.defaultDaysPerYear]
        );
      }
    }
    console.log('Created leave balances');
    
    // Add attendance records for last 6 months
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    
    let attendanceCount = 0;
    for (const empId of employeeIds.slice(0, 200)) { // Add attendance for first 200 employees
      for (let d = new Date(sixMonthsAgo); d <= new Date(); d.setDate(d.getDate() + 1)) {
        if (d.getDay() !== 0 && d.getDay() !== 6) { // Skip weekends
          const checkInHour = 8 + Math.floor(Math.random() * 2);
          const checkInMin = Math.floor(Math.random() * 60);
          const checkOutHour = 17 + Math.floor(Math.random() * 2);
          const checkOutMin = Math.floor(Math.random() * 60);
          
          await client.query(
            'INSERT INTO attendance ("employeeId", date, "checkInTime", "checkOutTime", status, "workingHours") VALUES ($1, $2, $3, $4, $5, $6)',
            [
              empId,
              d.toISOString().split('T')[0],
              `${String(checkInHour).padStart(2, '0')}:${String(checkInMin).padStart(2, '0')}:00`,
              `${String(checkOutHour).padStart(2, '0')}:${String(checkOutMin).padStart(2, '0')}:00`,
              'present',
              (checkOutHour + checkOutMin / 60 - checkInHour - checkInMin / 60).toFixed(2),
            ]
          );
          attendanceCount++;
        }
      }
      if (attendanceCount % 1000 === 0) {
        console.log(`Created ${attendanceCount} attendance records...`);
      }
    }
    console.log(`Total attendance records: ${attendanceCount}`);
    
    // Add leave requests (sample)
    for (let i = 0; i < 50; i++) {
      const empId = employeeIds[Math.floor(Math.random() * employeeIds.length)];
      const leaveTypeId = Object.values(leaveTypeIds)[Math.floor(Math.random() * Object.values(leaveTypeIds).length)];
      const startDate = new Date();
      startDate.setDate(startDate.getDate() + Math.floor(Math.random() * 60) + 1);
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + Math.floor(Math.random() * 10) + 1);
      
      await client.query(
        'INSERT INTO leave_requests ("employeeId", "leaveTypeId", "startDate", "endDate", "numberOfDays", reason, status) VALUES ($1, $2, $3, $4, $5, $6, $7)',
        [
          empId,
          leaveTypeId,
          startDate.toISOString().split('T')[0],
          endDate.toISOString().split('T')[0],
          Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)),
          'Annual leave',
          Math.random() > 0.5 ? 'approved' : 'pending',
        ]
      );
    }
    console.log('Created leave requests');
    
    // Create payroll cycle
    const currentDate = new Date();
    const payrollStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const payrollEnd = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const paymentDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 5);
    
    const cycleResult = await client.query(
      'INSERT INTO payroll_cycles (name, "startDate", "endDate", "paymentDate", status) VALUES ($1, $2, $3, $4, $5) RETURNING id',
      [
        `Payroll Cycle - ${payrollStart.toLocaleDateString()}`,
        payrollStart.toISOString().split('T')[0],
        payrollEnd.toISOString().split('T')[0],
        paymentDate.toISOString().split('T')[0],
        'draft',
      ]
    );
    const payrollCycleId = cycleResult.rows[0].id;
    console.log(`Created payroll cycle: ${payrollCycleId}`);
    
    console.log('\n✅ Database seeding completed successfully!');
  } catch (error) {
    console.error('Seeding error:', error);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
