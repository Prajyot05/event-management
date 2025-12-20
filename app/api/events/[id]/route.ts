import { NextRequest, NextResponse } from 'next/server';
import { EventService } from '@/lib/services/event.service';
import { updateEventSchema } from '@/lib/validators/event.validator';
import { tagsToString, generateSlug } from '@/lib/utils/helpers';
import type { ApiResponse, EventDetail } from '@/lib/types';
import { ZodError } from 'zod';

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const eventId = parseInt(id, 10);

    if (isNaN(eventId)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid event ID',
        },
        { status: 400 }
      );
    }

    const event = await EventService.findById(eventId);

    if (!event) {
      return NextResponse.json(
        {
          success: false,
          error: 'Event not found',
        },
        { status: 404 }
      );
    }

    const response: ApiResponse<EventDetail> = {
      success: true,
      data: event,
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error('GET /api/events/[id] error:', error);

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch event',
        details: error instanceof Error ? { message: error.message } : {},
      },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const eventId = parseInt(id, 10);

    if (isNaN(eventId)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid event ID',
        },
        { status: 400 }
      );
    }

    // Check if event exists
    const existingEvent = await EventService.findById(eventId);
    if (!existingEvent) {
      return NextResponse.json(
        {
          success: false,
          error: 'Event not found',
        },
        { status: 404 }
      );
    }

    const body = await request.json();
    const validatedData = updateEventSchema.parse(body);

    // Handle slug updates
    let slug = validatedData.slug;
    if (slug && slug !== existingEvent.slug) {
      const isSlugAvailable = await EventService.isSlugAvailable(slug, eventId);
      if (!isSlugAvailable) {
        slug = `${slug}-${Date.now()}`;
      }
    }

    // Process tags if present
    const tagsString = validatedData.tags ? tagsToString(validatedData.tags) : undefined;

    // Prepare update data with proper type conversions
    const updateData: Partial<{
      title?: string;
      description?: string;
      slug?: string;
      startDate?: Date;
      endDate?: Date;
      locationType?: string;
      locationName?: string | null;
      locationAddress?: string | null;
      virtualLink?: string | null;
      category?: string;
      tags?: string | null;
      imageUrl?: string | null;
      maxCapacity?: number | null;
      registrationEnabled?: boolean;
      registrationDeadline?: Date | null;
      status?: string;
      isPublic?: boolean;
      isFeatured?: boolean;
      organizerName?: string;
      organizerEmail?: string;
      organizerPhone?: string | null;
      isPaid?: boolean;
      price?: number | null;
      currency?: string;
    }> = {};

    // Copy scalar fields
    if (validatedData.title !== undefined) updateData.title = validatedData.title;
    if (validatedData.description !== undefined) updateData.description = validatedData.description;
    if (slug) updateData.slug = slug;
    if (validatedData.locationType !== undefined) updateData.locationType = validatedData.locationType;
    if (validatedData.locationName !== undefined) updateData.locationName = validatedData.locationName;
    if (validatedData.locationAddress !== undefined) updateData.locationAddress = validatedData.locationAddress;
    if (validatedData.virtualLink !== undefined) updateData.virtualLink = validatedData.virtualLink;
    if (validatedData.category !== undefined) updateData.category = validatedData.category;
    if (tagsString !== undefined) updateData.tags = tagsString;
    if (validatedData.imageUrl !== undefined) updateData.imageUrl = validatedData.imageUrl;
    if (validatedData.maxCapacity !== undefined) updateData.maxCapacity = validatedData.maxCapacity;
    if (validatedData.registrationEnabled !== undefined) updateData.registrationEnabled = validatedData.registrationEnabled;
    if (validatedData.status !== undefined) updateData.status = validatedData.status;
    if (validatedData.isPublic !== undefined) updateData.isPublic = validatedData.isPublic;
    if (validatedData.isFeatured !== undefined) updateData.isFeatured = validatedData.isFeatured;
    if (validatedData.organizerName !== undefined) updateData.organizerName = validatedData.organizerName;
    if (validatedData.organizerEmail !== undefined) updateData.organizerEmail = validatedData.organizerEmail;
    if (validatedData.organizerPhone !== undefined) updateData.organizerPhone = validatedData.organizerPhone;
    if (validatedData.isPaid !== undefined) updateData.isPaid = validatedData.isPaid;
    if (validatedData.price !== undefined) updateData.price = validatedData.price;
    if (validatedData.currency !== undefined) updateData.currency = validatedData.currency;

    // Convert date fields
    if (validatedData.startDate !== undefined) {
      updateData.startDate = new Date(validatedData.startDate);
    }
    if (validatedData.endDate !== undefined) {
      updateData.endDate = new Date(validatedData.endDate);
    }
    if (validatedData.registrationDeadline !== undefined) {
      updateData.registrationDeadline = validatedData.registrationDeadline 
        ? new Date(validatedData.registrationDeadline)
        : null;
    }

    // Update event
    const updatedEvent = await EventService.update(eventId, updateData);

    const response: ApiResponse<EventDetail> = {
      success: true,
      data: updatedEvent,
      message: 'Event updated successfully',
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error('PUT /api/events/[id] error:', error);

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
        error: 'Failed to update event',
        details: error instanceof Error ? { message: error.message } : {},
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;
    const eventId = parseInt(id, 10);

    if (isNaN(eventId)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid event ID',
        },
        { status: 400 }
      );
    }

    // Check if event exists
    const existingEvent = await EventService.findById(eventId);
    if (!existingEvent) {
      return NextResponse.json(
        {
          success: false,
          error: 'Event not found',
        },
        { status: 404 }
      );
    }

    // Delete event
    await EventService.delete(eventId);

    const response: ApiResponse<{ id: number }> = {
      success: true,
      data: { id: eventId },
      message: 'Event deleted successfully',
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error('DELETE /api/events/[id] error:', error);

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to delete event',
        details: error instanceof Error ? { message: error.message } : {},
      },
      { status: 500 }
    );
  }
}
