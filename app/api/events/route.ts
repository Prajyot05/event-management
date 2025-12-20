import { NextRequest, NextResponse } from 'next/server';
import { EventService } from '@/lib/services/event.service';
import { eventQuerySchema, createEventSchema } from '@/lib/validators/event.validator';
import { calculatePagination, generateSlug, tagsToString } from '@/lib/utils/helpers';
import type { ApiResponse, PaginatedResponse, EventListItem, EventDetail } from '@/lib/types';
import { ZodError } from 'zod';

export async function GET(request: NextRequest) {
  try {
    // Parse and validate query parameters
    const searchParams = request.nextUrl.searchParams;
    const queryParams = eventQuerySchema.parse({
      page: searchParams.get('page') || '1',
      limit: searchParams.get('limit') || '10',
      category: searchParams.get('category') || undefined,
      status: searchParams.get('status') || undefined,
      search: searchParams.get('search') || undefined,
      featured: searchParams.get('featured') || undefined,
    });

    // Fetch events from database
    const { events, total } = await EventService.findAll(
      {
        category: queryParams.category,
        status: queryParams.status,
        search: queryParams.search,
        featured: queryParams.featured,
      },
      undefined, // sort options can be added later
      queryParams.page,
      queryParams.limit
    );

    // Calculate pagination metadata
    const pagination = calculatePagination(
      total,
      queryParams.page,
      queryParams.limit
    );

    // Return paginated response
    const response: PaginatedResponse<EventListItem> = {
      success: true,
      data: {
        items: events,
        pagination,
      },
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error('GET /api/events error:', error);

    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid query parameters',
          details: error.issues,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch events',
        details: error instanceof Error ? { message: error.message } : {},
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validatedData = createEventSchema.parse(body);

    // Auto-generate slug if not provided or ensure uniqueness
    let slug = validatedData.slug || generateSlug(validatedData.title);
    const isSlugAvailable = await EventService.isSlugAvailable(slug);
    
    if (!isSlugAvailable) {
      slug = `${slug}-${Date.now()}`;
    }

    // Process tags if present
    const tagsString = validatedData.tags ? tagsToString(validatedData.tags) : null;

    // Create event
    const event = await EventService.create({
      ...validatedData,
      slug,
      tags: tagsString,
      startDate: new Date(validatedData.startDate),
      endDate: new Date(validatedData.endDate),
      registrationDeadline: validatedData.registrationDeadline 
        ? new Date(validatedData.registrationDeadline)
        : null,
    });

    const response: ApiResponse<EventDetail> = {
      success: true,
      data: event,
      message: 'Event created successfully',
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error('POST /api/events error:', error);

    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          details: error.issues,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create event',
        details: error instanceof Error ? { message: error.message } : {},
      },
      { status: 500 }
    );
  }
}
