import {
  pgTable,
  text,
  timestamp,
  boolean,
  serial,
  varchar,
  integer,
  date,
  time,
  decimal,
  jsonb,
} from 'drizzle-orm/pg-core'

// --- Better Auth required tables -------------------------------------------
// Column names are camelCase to match Better Auth's defaults. Do not rename.

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false),
  image: text('image'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expiresAt').notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
  ipAddress: text('ipAddress'),
  userAgent: text('userAgent'),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
})

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('accountId').notNull(),
  providerId: text('providerId').notNull(),
  userId: text('userId')
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('accessToken'),
  refreshToken: text('refreshToken'),
  idToken: text('idToken'),
  accessTokenExpiresAt: timestamp('accessTokenExpiresAt'),
  refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expiresAt').notNull(),
  createdAt: timestamp('createdAt').defaultNow(),
  updatedAt: timestamp('updatedAt').defaultNow(),
})

// --- HR/Payroll App Tables ------------------------------------------------

export const departments = pgTable('departments', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull().unique(),
  description: text('description'),
  managerId: text('managerId'),
  budget: decimal('budget', { precision: 15, scale: 2 }),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const positions = pgTable('positions', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  departmentId: integer('departmentId').notNull(),
  description: text('description'),
  salaryMin: decimal('salaryMin', { precision: 15, scale: 2 }),
  salaryMax: decimal('salaryMax', { precision: 15, scale: 2 }),
  isActive: boolean('isActive').default(true),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const employees = pgTable('employees', {
  id: serial('id').primaryKey(),
  firstName: varchar('firstName', { length: 255 }).notNull(),
  lastName: varchar('lastName', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  phone: varchar('phone', { length: 20 }),
  dateOfBirth: date('dateOfBirth'),
  gender: varchar('gender', { length: 50 }),
  address: text('address'),
  city: varchar('city', { length: 100 }),
  state: varchar('state', { length: 100 }),
  postalCode: varchar('postalCode', { length: 20 }),
  country: varchar('country', { length: 100 }),
  departmentId: integer('departmentId').notNull(),
  positionId: integer('positionId').notNull(),
  managerId: integer('managerId'),
  employmentType: varchar('employmentType', { length: 50 }),
  joinDate: date('joinDate').notNull(),
  endDate: date('endDate'),
  status: varchar('status', { length: 50 }).default('active'),
  salary: decimal('salary', { precision: 15, scale: 2 }),
  baseSalary: decimal('baseSalary', { precision: 15, scale: 2 }),
  taxId: varchar('taxId', { length: 20 }),
  bankAccountNumber: varchar('bankAccountNumber', { length: 50 }),
  bankName: varchar('bankName', { length: 255 }),
  emergencyContactName: varchar('emergencyContactName', { length: 255 }),
  emergencyContactPhone: varchar('emergencyContactPhone', { length: 20 }),
  emergencyContactRelation: varchar('emergencyContactRelation', { length: 100 }),
  notes: text('notes'),
  isActive: boolean('isActive').default(true),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const attendance = pgTable('attendance', {
  id: serial('id').primaryKey(),
  employeeId: integer('employeeId').notNull(),
  date: date('date').notNull(),
  checkInTime: time('checkInTime'),
  checkOutTime: time('checkOutTime'),
  status: varchar('status', { length: 50 }),
  workingHours: decimal('workingHours', { precision: 5, scale: 2 }),
  notes: text('notes'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const leaveTypes = pgTable('leave_types', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull().unique(),
  description: text('description'),
  defaultDaysPerYear: integer('defaultDaysPerYear'),
  carryOverDays: integer('carryOverDays').default(0),
  requiresApproval: boolean('requiresApproval').default(true),
  isActive: boolean('isActive').default(true),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const leaveRequests = pgTable('leave_requests', {
  id: serial('id').primaryKey(),
  employeeId: integer('employeeId').notNull(),
  leaveTypeId: integer('leaveTypeId').notNull(),
  startDate: date('startDate').notNull(),
  endDate: date('endDate').notNull(),
  numberOfDays: decimal('numberOfDays', { precision: 5, scale: 2 }),
  reason: text('reason'),
  status: varchar('status', { length: 50 }).default('pending'),
  approvedBy: integer('approvedBy'),
  approvalDate: timestamp('approvalDate'),
  rejectionReason: text('rejectionReason'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const leaveBalances = pgTable('leave_balances', {
  id: serial('id').primaryKey(),
  employeeId: integer('employeeId').notNull(),
  leaveTypeId: integer('leaveTypeId').notNull(),
  year: integer('year').notNull(),
  allocatedDays: decimal('allocatedDays', { precision: 5, scale: 2 }),
  usedDays: decimal('usedDays', { precision: 5, scale: 2 }).default(0),
  carryOverDays: decimal('carryOverDays', { precision: 5, scale: 2 }).default(0),
  remainingDays: decimal('remainingDays', { precision: 5, scale: 2 }),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const payrollCycles = pgTable('payroll_cycles', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  startDate: date('startDate').notNull(),
  endDate: date('endDate').notNull(),
  paymentDate: date('paymentDate').notNull(),
  status: varchar('status', { length: 50 }).default('draft'),
  totalEmployees: integer('totalEmployees'),
  totalAmount: decimal('totalAmount', { precision: 15, scale: 2 }),
  createdBy: text('createdBy'),
  approvedBy: text('approvedBy'),
  approvalDate: timestamp('approvalDate'),
  processedDate: timestamp('processedDate'),
  notes: text('notes'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const payrollDetails = pgTable('payroll_details', {
  id: serial('id').primaryKey(),
  payrollCycleId: integer('payrollCycleId').notNull(),
  employeeId: integer('employeeId').notNull(),
  baseSalary: decimal('baseSalary', { precision: 15, scale: 2 }),
  allowances: decimal('allowances', { precision: 15, scale: 2 }).default(0),
  deductions: decimal('deductions', { precision: 15, scale: 2 }).default(0),
  overtimeAmount: decimal('overtimeAmount', { precision: 15, scale: 2 }).default(0),
  bonusAmount: decimal('bonusAmount', { precision: 15, scale: 2 }).default(0),
  taxAmount: decimal('taxAmount', { precision: 15, scale: 2 }).default(0),
  netSalary: decimal('netSalary', { precision: 15, scale: 2 }),
  paymentMethod: varchar('paymentMethod', { length: 50 }),
  paymentStatus: varchar('paymentStatus', { length: 50 }).default('pending'),
  paymentDate: date('paymentDate'),
  bankTransactionId: varchar('bankTransactionId', { length: 255 }),
  notes: text('notes'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const performanceReviews = pgTable('performance_reviews', {
  id: serial('id').primaryKey(),
  employeeId: integer('employeeId').notNull(),
  reviewerEmployeeId: integer('reviewerEmployeeId').notNull(),
  reviewPeriodStart: date('reviewPeriodStart').notNull(),
  reviewPeriodEnd: date('reviewPeriodEnd').notNull(),
  overallRating: decimal('overallRating', { precision: 3, scale: 2 }),
  technicalSkillsRating: decimal('technicalSkillsRating', { precision: 3, scale: 2 }),
  communicationRating: decimal('communicationRating', { precision: 3, scale: 2 }),
  leadershipRating: decimal('leadershipRating', { precision: 3, scale: 2 }),
  teamworkRating: decimal('teamworkRating', { precision: 3, scale: 2 }),
  comments: text('comments'),
  strengths: text('strengths'),
  improvementAreas: text('improvementAreas'),
  goals: text('goals'),
  status: varchar('status', { length: 50 }).default('draft'),
  submittedDate: timestamp('submittedDate'),
  acknowledgedDate: timestamp('acknowledgedDate'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const approvals = pgTable('approvals', {
  id: serial('id').primaryKey(),
  type: varchar('type', { length: 50 }).notNull(),
  entityId: integer('entityId').notNull(),
  employeeId: integer('employeeId').notNull(),
  requestedBy: text('requestedBy'),
  approvalType: varchar('approvalType', { length: 50 }),
  status: varchar('status', { length: 50 }).default('pending'),
  approvedBy: text('approvedBy'),
  approvalDate: timestamp('approvalDate'),
  comments: text('comments'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const notifications = pgTable('notifications', {
  id: serial('id').primaryKey(),
  userId: text('userId').notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  message: text('message'),
  type: varchar('type', { length: 50 }),
  relatedEntityType: varchar('relatedEntityType', { length: 50 }),
  relatedEntityId: integer('relatedEntityId'),
  isRead: boolean('isRead').default(false),
  readAt: timestamp('readAt'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export const employeeDocuments = pgTable('employee_documents', {
  id: serial('id').primaryKey(),
  employeeId: integer('employeeId').notNull(),
  documentType: varchar('documentType', { length: 100 }).notNull(),
  documentName: varchar('documentName', { length: 255 }),
  documentUrl: text('documentUrl'),
  issueDate: date('issueDate'),
  expiryDate: date('expiryDate'),
  verificationStatus: varchar('verificationStatus', { length: 50 }),
  uploadedDate: timestamp('uploadedDate'),
  notes: text('notes'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})

export const auditLogs = pgTable('audit_logs', {
  id: serial('id').primaryKey(),
  userId: text('userId'),
  action: varchar('action', { length: 100 }).notNull(),
  entityType: varchar('entityType', { length: 100 }),
  entityId: integer('entityId'),
  oldValues: jsonb('oldValues'),
  newValues: jsonb('newValues'),
  ipAddress: varchar('ipAddress', { length: 45 }),
  userAgent: text('userAgent'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
})

export const hrSettings = pgTable('hr_settings', {
  id: serial('id').primaryKey(),
  settingKey: varchar('settingKey', { length: 255 }).notNull().unique(),
  settingValue: text('settingValue'),
  settingType: varchar('settingType', { length: 50 }),
  description: text('description'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt').notNull().defaultNow(),
})
