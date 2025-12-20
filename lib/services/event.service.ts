// Event Service Layer
// Business logic layer for event operations
// Separates database operations from API routes for better maintainability

import { db } from '@/lib/db';
import { events, type Event, type NewEvent } from '@/lib/db/schema';
import { eq, and, like, or, desc, asc, sql } from 'drizzle-orm';
import type { EventFilters, EventSortOptions } from '@/lib/types';

// Service class for Event operations
// Encapsulates all database operations with clean, reusable methods
export class EventService {
  // Create a new event
  static async create(data: NewEvent): Promise<Event> {
    try {
      const [event] = await db.insert(events).values(data).returning();
      
      if (!event?.id) {
        throw new Error('Failed to create event - no ID returned');
      }

      return event;
    } catch (error) {
      console.error('EventService.create error:', error);
      throw error;
    }
  }

  // Find event by ID
  static async findById(id: number): Promise<Event | null> {
    try {
      const [event] = await db
        .select()
        .from(events)
        .where(eq(events.id, id))
        .limit(1);

      return event || null;
    } catch (error) {
      console.error('EventService.findById error:', error);
      throw error;
    }
  }

  // Find event by slug
  static async findBySlug(slug: string): Promise<Event | null> {
    try {
      const [event] = await db
        .select()
        .from(events)
        .where(eq(events.slug, slug))
        .limit(1);

      return event || null;
    } catch (error) {
      console.error('EventService.findBySlug error:', error);
      throw error;
    }
  }

  // Get all events with filtering, sorting, and pagination
  static async findAll(
    filters?: EventFilters,
    sort?: EventSortOptions,
    page: number = 1,
    limit: number = 10
  ): Promise<{ events: Event[]; total: number }> {
    try {
      // Build where conditions
      const conditions = [];

      if (filters?.category) {
        conditions.push(eq(events.category, filters.category));
      }

      if (filters?.status) {
        conditions.push(eq(events.status, filters.status));
      }

      if (filters?.featured !== undefined) {
        conditions.push(eq(events.isFeatured, filters.featured));
      }

      if (filters?.locationType) {
        conditions.push(eq(events.locationType, filters.locationType));
      }

      if (filters?.search) {
        conditions.push(
          or(
            like(events.title, `%${filters.search}%`),
            like(events.description, `%${filters.search}%`),
            like(events.organizerName, `%${filters.search}%`)
          )!
        );
      }

      const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

      // Build order by clause
      const sortField = sort?.field || 'startDate';
      const sortDirection = sort?.direction || 'desc';
      const orderBy = sortDirection === 'asc' 
        ? asc(events[sortField])
        : desc(events[sortField]);

      // Get total count
      const [{ count }] = await db
        .select({ count: sql<number>`count(*)` })
        .from(events)
        .where(whereClause);

      // Get paginated results
      const offset = (page - 1) * limit;
      const results = await db
        .select()
        .from(events)
        .where(whereClause)
        .orderBy(orderBy)
        .limit(limit)
        .offset(offset);

      return {
        events: results,
        total: Number(count),
      };
    } catch (error) {
      console.error('EventService.findAll error:', error);
      throw error;
    }
  }

  // Update an event
  static async update(id: number, data: Partial<NewEvent>): Promise<Event> {
    try {
      // Update the event
      await db
        .update(events)
        .set({
          ...data,
          updatedAt: new Date(),
        })
        .where(eq(events.id, id));

      // Fetch and return updated event
      const updatedEvent = await this.findById(id);

      if (!updatedEvent) {
        throw new Error('Event not found after update');
      }

      return updatedEvent;
    } catch (error) {
      console.error('EventService.update error:', error);
      throw error;
    }
  }

  // Delete an event
  static async delete(id: number): Promise<boolean> {
    try {
      const result = await db
        .delete(events)
        .where(eq(events.id, id));

      return true;
    } catch (error) {
      console.error('EventService.delete error:', error);
      throw error;
    }
  }

  // Check if slug is available
  static async isSlugAvailable(slug: string, excludeId?: number): Promise<boolean> {
    try {
      const conditions = [eq(events.slug, slug)];
      
      if (excludeId) {
        conditions.push(sql`${events.id} != ${excludeId}`);
      }

      const [existing] = await db
        .select({ id: events.id })
        .from(events)
        .where(and(...conditions))
        .limit(1);

      return !existing;
    } catch (error) {
      console.error('EventService.isSlugAvailable error:', error);
      throw error;
    }
  }

  // Get event categories (for filters)
  static async getCategories(): Promise<string[]> {
    try {
      const results = await db
        .selectDistinct({ category: events.category })
        .from(events)
        .orderBy(asc(events.category));

      return results.map(r => r.category);
    } catch (error) {
      console.error('EventService.getCategories error:', error);
      throw error;
    }
  }
}
