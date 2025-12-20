// Shared TypeScript Type Definitions
// Centralized type definitions for consistent typing across the application
// Using type aliases only (as per requirements)

import type { Event } from '@/lib/db/schema';

// API response wrapper types
// Provides consistent response structure for all API endpoints
export type ApiResponse<T> = {
  success: true;
  data: T;
  message?: string;
};

export type ApiErrorResponse = {
  success: false;
  error: string;
  details?: Record<string, unknown>;
};

// Pagination types
export type PaginationMeta = {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type PaginatedResponse<T> = ApiResponse<{
  items: T[];
  pagination: PaginationMeta;
}>;

/**
 * Event-related types
 */
export type EventListItem = Event;

export type EventDetail = Event;

export type EventFormData = Omit<Event, 'id' | 'createdAt' | 'updatedAt' | 'currentAttendees'>;

// Location type union
export type LocationType = 'physical' | 'virtual' | 'hybrid';

// Event status union
export type EventStatus = 'draft' | 'published' | 'cancelled' | 'completed';

// Event category type (extensible)
export type EventCategory = 
  | 'conference'
  | 'workshop'
  | 'meetup'
  | 'webinar'
  | 'seminar'
  | 'networking'
  | 'hackathon'
  | 'festival'
  | 'other';

// Filter options for event queries
export type EventFilters = {
  category?: string;
  status?: EventStatus;
  search?: string;
  featured?: boolean;
  locationType?: LocationType;
};

// Sort options
export type EventSortField = 'startDate' | 'createdAt' | 'title' | 'currentAttendees';
export type SortDirection = 'asc' | 'desc';

export type EventSortOptions = {
  field: EventSortField;
  direction: SortDirection;
};
