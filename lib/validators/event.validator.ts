// Zod Validation Schemas

import { z } from 'zod';

// Event location type enum
export const locationTypeSchema = z.enum(['physical', 'virtual', 'hybrid']);

// Event status enum
export const eventStatusSchema = z.enum(['draft', 'published', 'cancelled', 'completed']);

// Base event schema with all validation rules
export const eventSchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(255, 'Title must not exceed 255 characters')
    .trim(),
  
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(5000, 'Description must not exceed 5000 characters')
    .trim(),
  
  slug: z
    .string()
    .min(3, 'Slug must be at least 3 characters')
    .max(255, 'Slug must not exceed 255 characters')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase alphanumeric with hyphens')
    .trim(),
  
  startDate: z
    .string()
    .datetime({ message: 'Invalid start date format' })
    .or(z.date()),
  
  endDate: z
    .string()
    .datetime({ message: 'Invalid end date format' })
    .or(z.date()),
  
  locationType: locationTypeSchema,
  
  locationName: z
    .string()
    .max(255, 'Location name must not exceed 255 characters')
    .trim()
    .optional()
    .nullable(),
  
  locationAddress: z
    .string()
    .max(1000, 'Location address must not exceed 1000 characters')
    .trim()
    .optional()
    .nullable(),
  
  virtualLink: z
    .string()
    .url('Invalid virtual link URL')
    .max(500, 'Virtual link must not exceed 500 characters')
    .optional()
    .nullable()
    .or(z.literal('')),
  
  category: z
    .string()
    .min(2, 'Category must be at least 2 characters')
    .max(100, 'Category must not exceed 100 characters')
    .trim(),
  
  tags: z
    .array(z.string())
    .max(10, 'Maximum 10 tags allowed')
    .optional()
    .nullable(),
  
  imageUrl: z
    .string()
    .url('Invalid image URL')
    .max(1000, 'Image URL must not exceed 1000 characters')
    .optional()
    .nullable()
    .or(z.literal('')),
  
  maxCapacity: z
    .number()
    .int('Capacity must be a whole number')
    .positive('Capacity must be positive')
    .max(1000000, 'Capacity seems unrealistic')
    .optional()
    .nullable(),
  
  currentAttendees: z
    .number()
    .int('Attendees must be a whole number')
    .nonnegative('Attendees cannot be negative')
    .default(0),
  
  registrationEnabled: z.boolean().default(true),
  
  registrationDeadline: z
    .string()
    .datetime({ message: 'Invalid registration deadline format' })
    .or(z.date())
    .optional()
    .nullable(),
  
  status: eventStatusSchema.default('draft'),
  
  isPublic: z.boolean().default(true),
  
  isFeatured: z.boolean().default(false),
  
  organizerName: z
    .string()
    .min(2, 'Organizer name must be at least 2 characters')
    .max(255, 'Organizer name must not exceed 255 characters')
    .trim(),
  
  organizerEmail: z
    .string()
    .email('Invalid organizer email address')
    .max(255, 'Email must not exceed 255 characters')
    .trim(),
  
  organizerPhone: z
    .string()
    .regex(/^[\d\s\-\+\(\)]+$/, 'Invalid phone number format')
    .max(50, 'Phone number must not exceed 50 characters')
    .trim()
    .optional()
    .nullable(),
  
  isPaid: z.boolean().default(false),
  
  price: z
    .number()
    .int('Price must be in cents (whole number)')
    .nonnegative('Price cannot be negative')
    .optional()
    .nullable(),
  
  currency: z
    .string()
    .length(3, 'Currency must be a 3-letter code')
    .toUpperCase()
    .default('USD'),
})
.refine(
  (data) => {
    const start = new Date(data.startDate);
    const end = new Date(data.endDate);
    return end > start;
  },
  {
    message: 'End date must be after start date',
    path: ['endDate'],
  }
)
.refine(
  (data) => {
    if (data.locationType === 'virtual' || data.locationType === 'hybrid') {
      return !!data.virtualLink && data.virtualLink.trim() !== '';
    }
    return true;
  },
  {
    message: 'Virtual link is required for virtual or hybrid events',
    path: ['virtualLink'],
  }
)
.refine(
  (data) => {
    if (data.locationType === 'physical' || data.locationType === 'hybrid') {
      return !!data.locationName && data.locationName.trim() !== '';
    }
    return true;
  },
  {
    message: 'Location name is required for physical or hybrid events',
    path: ['locationName'],
  }
)
.refine(
  (data) => {
    if (data.isPaid) {
      return typeof data.price === 'number' && data.price > 0;
    }
    return true;
  },
  {
    message: 'Price is required for paid events',
    path: ['price'],
  }
)
.refine(
  (data) => {
    if (data.maxCapacity && data.currentAttendees) {
      return data.currentAttendees <= data.maxCapacity;
    }
    return true;
  },
  {
    message: 'Current attendees cannot exceed max capacity',
    path: ['currentAttendees'],
  }
);

// Schema for creating a new event
// Omits auto-generated fields
export const createEventSchema = eventSchema.omit({
  currentAttendees: true,
});

// Schema for updating an event
// Makes all fields optional except critical ones
export const updateEventSchema = eventSchema.partial();

// Schema for query parameters (filtering, pagination)
export const eventQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  category: z.string().optional(),
  status: eventStatusSchema.optional(),
  search: z.string().optional(),
  featured: z.coerce.boolean().optional(),
});

// Type exports for TypeScript
export type EventInput = z.infer<typeof eventSchema>;
export type CreateEventInput = z.infer<typeof createEventSchema>;
export type UpdateEventInput = z.infer<typeof updateEventSchema>;
export type EventQueryParams = z.infer<typeof eventQuerySchema>;
