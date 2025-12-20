import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { 
  EventListItem, 
  EventDetail, 
  ApiResponse, 
  PaginatedResponse,
} from '@/lib/types';

// API Base URL
const API_BASE = '/api/events';

// Query Keys
export const eventKeys = {
  all: ['events'] as const,
  lists: () => [...eventKeys.all, 'list'] as const,
  list: (filters?: Record<string, unknown>) => [...eventKeys.lists(), filters] as const,
  details: () => [...eventKeys.all, 'detail'] as const,
  detail: (id: number) => [...eventKeys.details(), id] as const,
};

// Fetch all events with pagination and filters
export function useEvents(params?: {
  page?: number;
  limit?: number;
  category?: string;
  status?: string;
  search?: string;
  featured?: boolean;
}) {
  return useQuery({
    queryKey: eventKeys.list(params),
    queryFn: async () => {
      const searchParams = new URLSearchParams();
      if (params?.page) searchParams.set('page', params.page.toString());
      if (params?.limit) searchParams.set('limit', params.limit.toString());
      if (params?.category) searchParams.set('category', params.category);
      if (params?.status) searchParams.set('status', params.status);
      if (params?.search) searchParams.set('search', params.search);
      if (params?.featured !== undefined) searchParams.set('featured', params.featured.toString());

      const response = await fetch(`${API_BASE}?${searchParams.toString()}`);
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to fetch events');
      }

      const data: PaginatedResponse<EventListItem> = await response.json();
      return data.data;
    },
  });
}

// Fetch single event by ID
export function useEvent(id: number) {
  return useQuery({
    queryKey: eventKeys.detail(id),
    queryFn: async () => {
      const response = await fetch(`${API_BASE}/${id}`);
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to fetch event');
      }

      const data: ApiResponse<EventDetail> = await response.json();
      return data.data;
    },
    enabled: !!id && id > 0,
  });
}

// Create new event mutation
export function useCreateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      const response = await fetch(API_BASE, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create event');
      }

      const result: ApiResponse<EventDetail> = await response.json();
      return result.data;
    },
    onSuccess: () => {
      // Invalidate and refetch events list
      queryClient.invalidateQueries({ queryKey: eventKeys.lists() });
    },
  });
}

// Update event mutation
export function useUpdateEvent(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Record<string, unknown>) => {
      const response = await fetch(`${API_BASE}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update event');
      }

      const result: ApiResponse<EventDetail> = await response.json();
      return result.data;
    },
    onSuccess: (data) => {
      // Update cached event detail
      queryClient.setQueryData(eventKeys.detail(id), data);
      // Invalidate lists to reflect changes
      queryClient.invalidateQueries({ queryKey: eventKeys.lists() });
    },
  });
}

// Delete event mutation
export function useDeleteEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      const response = await fetch(`${API_BASE}/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to delete event');
      }

      return id;
    },
    onSuccess: (id) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: eventKeys.detail(id) });
      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: eventKeys.lists() });
    },
  });
}
