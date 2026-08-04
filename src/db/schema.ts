import { relations } from 'drizzle-orm';
import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const studentsTable = pgTable('students', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  admissionNo: text('admission_no').notNull(),
  gradeLevel: text('grade_level').notNull(),
  stream: text('stream').notNull(),
  curriculumSystem: text('curriculum_system').notNull(),
  parentName: text('parent_name').notNull(),
  parentEmail: text('parent_email').notNull(),
  attendanceRate: integer('attendance_rate').default(95),
  status: text('status').default('Active'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const reportsTable = pgTable('reports', {
  id: text('id').primaryKey(),
  studentId: text('student_id').references(() => studentsTable.id).notNull(),
  studentName: text('student_name').notNull(),
  admissionNo: text('admission_no').notNull(),
  gradeLevel: text('grade_level').notNull(),
  term: text('term').notNull(),
  year: integer('year').notNull(),
  dateGenerated: text('date_generated').notNull(),
  curriculumSystem: text('curriculum_system').notNull(),
  overallGpaOrMean: text('overall_gpa_or_mean').notNull(),
  emailSentStatus: text('email_sent_status').default('Pending'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const usersRelations = relations(users, () => ({
}));
