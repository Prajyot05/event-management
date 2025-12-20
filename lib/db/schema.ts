import { pgTable, varchar, text, timestamp, integer, boolean, serial, index } from 'drizzle-orm/pg-core';

// Events Table
export const events = pgTable('events', {
  // Primary identifier
  id: serial('id').primaryKey(),
  
  // Core event information
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description').notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  
  // Event timing
  startDate: timestamp('start_date').notNull(),
  endDate: timestamp('end_date').notNull(),
  
  // Location details (supports both virtual and physical events)
  locationType: varchar('location_type', { length: 50 }).notNull().default('physical'), // 'physical' | 'virtual' | 'hybrid'
  locationName: varchar('location_name', { length: 255 }),
  locationAddress: text('location_address'),
  virtualLink: text('virtual_link'),
  
  // Event metadata
  category: varchar('category', { length: 100 }).notNull(),
  tags: text('tags'), // JSON array stored as text
  imageUrl: text('image_url'),
  
  // Capacity and registration
  maxCapacity: integer('max_capacity'),
  currentAttendees: integer('current_attendees').notNull().default(0),
  registrationEnabled: boolean('registration_enabled').notNull().default(true),
  registrationDeadline: timestamp('registration_deadline'),
  
  // Event status and visibility
  status: varchar('status', { length: 50 }).notNull().default('draft'), // 'draft' | 'published' | 'cancelled' | 'completed'
  isPublic: boolean('is_public').notNull().default(true),
  isFeatured: boolean('is_featured').notNull().default(false),
  
  // Organizer information
  organizerName: varchar('organizer_name', { length: 255 }).notNull(),
  organizerEmail: varchar('organizer_email', { length: 255 }).notNull(),
  organizerPhone: varchar('organizer_phone', { length: 50 }),
  
  // Pricing (optional - for future expansion)
  isPaid: boolean('is_paid').notNull().default(false),
  price: integer('price'), // In cents to avoid decimal issues
  currency: varchar('currency', { length: 3 }).default('USD'),
  
  // Timestamps for audit trail
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
}, (table) => ({
  // Indexes for performance optimization
  slugIdx: index('slug_idx').on(table.slug),
  categoryIdx: index('category_idx').on(table.category),
  statusIdx: index('status_idx').on(table.status),
  startDateIdx: index('start_date_idx').on(table.startDate),
}));

export type Event = typeof events.$inferSelect;
export type NewEvent = typeof events.$inferInsert;
