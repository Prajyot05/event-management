'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCreateEvent, useUpdateEvent, useEvent } from '@/lib/hooks/use-events';
import { generateSlug } from '@/lib/utils/helpers';
import { toast } from 'sonner';
import { Loader2, Save, X } from 'lucide-react';

type EventFormProps = {
  mode: 'create' | 'edit';
  eventId?: number;
};

type FormState = {
  title: string;
  description: string;
  slug: string;
  startDate: string;
  endDate: string;
  locationType: 'physical' | 'virtual' | 'hybrid';
  locationName: string;
  locationAddress: string;
  virtualLink: string;
  category: string;
  tags: string[];
  imageUrl: string;
  maxCapacity?: number;
  registrationEnabled: boolean;
  registrationDeadline: string;
  status: 'draft' | 'published' | 'cancelled' | 'completed';
  isPublic: boolean;
  isFeatured: boolean;
  organizerName: string;
  organizerEmail: string;
  organizerPhone: string;
  isPaid: boolean;
  price?: number;
  currency: string;
};

export default function EventForm({ mode, eventId }: EventFormProps) {
  const router = useRouter();
  const createMutation = useCreateEvent();
  const updateMutation = mode === 'edit' && eventId ? useUpdateEvent(eventId) : null;
  const { data: existingEvent } = mode === 'edit' && eventId ? useEvent(eventId) : { data: null };

  const [formData, setFormData] = useState<FormState>({
    title: '',
    description: '',
    slug: '',
    startDate: '',
    endDate: '',
    locationType: 'physical',
    locationName: '',
    locationAddress: '',
    virtualLink: '',
    category: '',
    tags: [],
    imageUrl: '',
    maxCapacity: undefined,
    registrationEnabled: true,
    registrationDeadline: '',
    status: 'draft',
    isPublic: true,
    isFeatured: false,
    organizerName: '',
    organizerEmail: '',
    organizerPhone: '',
    isPaid: false,
    price: undefined,
    currency: 'USD',
  });

  const [tagInput, setTagInput] = useState('');

  // Load existing event data for edit mode
  useEffect(() => {
    if (existingEvent && mode === 'edit') {
      setFormData({
        title: existingEvent.title,
        description: existingEvent.description,
        slug: existingEvent.slug,
        startDate: new Date(existingEvent.startDate).toISOString().slice(0, 16),
        endDate: new Date(existingEvent.endDate).toISOString().slice(0, 16),
        locationType: existingEvent.locationType as 'physical' | 'virtual' | 'hybrid',
        locationName: existingEvent.locationName || '',
        locationAddress: existingEvent.locationAddress || '',
        virtualLink: existingEvent.virtualLink || '',
        category: existingEvent.category,
        tags: existingEvent.tags ? JSON.parse(existingEvent.tags) : [],
        imageUrl: existingEvent.imageUrl || '',
        maxCapacity: existingEvent.maxCapacity || undefined,
        registrationEnabled: existingEvent.registrationEnabled,
        registrationDeadline: existingEvent.registrationDeadline 
          ? new Date(existingEvent.registrationDeadline).toISOString().slice(0, 16)
          : '',
        status: existingEvent.status as 'draft' | 'published',
        isPublic: existingEvent.isPublic,
        isFeatured: existingEvent.isFeatured,
        organizerName: existingEvent.organizerName,
        organizerEmail: existingEvent.organizerEmail,
        organizerPhone: existingEvent.organizerPhone || '',
        isPaid: existingEvent.isPaid,
        price: existingEvent.price || undefined,
        currency: existingEvent.currency || 'USD',
      });
    }
  }, [existingEvent, mode]);

  const handleChange = (field: keyof FormState, value: unknown) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    // Auto-generate slug from title
    if (field === 'title' && typeof value === 'string') {
      const slug = generateSlug(value);
      setFormData(prev => ({ ...prev, slug }));
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && formData.tags && formData.tags.length < 10) {
      setFormData(prev => ({
        ...prev,
        tags: [...(prev.tags || []), tagInput.trim()],
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (index: number) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags?.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Convert form data to API format
      const apiData = {
        ...formData,
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
        registrationDeadline: formData.registrationDeadline 
          ? new Date(formData.registrationDeadline).toISOString() 
          : undefined,
      };

      if (mode === 'create') {
        const result = await createMutation.mutateAsync(apiData);
        toast.success('Event created successfully!');
        router.push(`/events/${result.id}`);
      } else if (mode === 'edit' && updateMutation) {
        await updateMutation.mutateAsync(apiData);
        toast.success('Event updated successfully!');
        router.push(`/events/${eventId}`);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to save event');
    }
  };

  const isLoading = createMutation.isPending || (updateMutation?.isPending ?? false);

  const getCurrencyExample = () => {
    const symbols: Record<string, string> = {
      USD: '$20.00',
      EUR: '€20.00',
      GBP: '£20.00',
      INR: '₹20.00'
    };
    return symbols[formData.currency] || '$20.00';
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic Information */}
      <section className="bg-primary-900 border border-primary-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-primary-100 mb-6">Basic Information</h2>
        
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-primary-300 mb-2">
              Event Title <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 placeholder:text-primary-500 focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="Enter event title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-primary-300 mb-2">
              URL Slug <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.slug}
              onChange={(e) => handleChange('slug', e.target.value)}
              className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 placeholder:text-primary-500 focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="event-url-slug"
            />
            <p className="mt-1 text-xs text-primary-500">Auto-generated from title, or customize it</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-primary-300 mb-2">
              Description <span className="text-red-400">*</span>
            </label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              rows={5}
              className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 placeholder:text-primary-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
              placeholder="Describe your event in detail..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-primary-300 mb-2">
                Category <span className="text-red-400">*</span>
              </label>
              <select
                required
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
                className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 focus:outline-none focus:border-blue-500 transition-colors"
              >
                <option value="">Select category</option>
                <option value="conference">Conference</option>
                <option value="workshop">Workshop</option>
                <option value="meetup">Meetup</option>
                <option value="webinar">Webinar</option>
                <option value="seminar">Seminar</option>
                <option value="networking">Networking</option>
                <option value="hackathon">Hackathon</option>
                <option value="festival">Festival</option>
                <option value="sports">Sports</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-primary-300 mb-2">
                Event Image URL
              </label>
              <input
                type="url"
                value={formData.imageUrl}
                onChange={(e) => handleChange('imageUrl', e.target.value)}
                className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 placeholder:text-primary-500 focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="https://example.com/image.jpg"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-primary-300 mb-2">Tags</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                className="flex-1 px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 placeholder:text-primary-500 focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="Add tag and press Enter"
              />
              <button
                type="button"
                onClick={handleAddTag}
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
              >
                Add
              </button>
            </div>
            {formData.tags && formData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-primary-800 text-primary-300 rounded-lg text-sm"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(index)}
                      className="hover:text-red-400 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Date & Time */}
      <section className="bg-primary-900 border border-primary-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-primary-100 mb-6">Date & Time</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-primary-300 mb-2">
              Start Date & Time <span className="text-red-400">*</span>
            </label>
            <input
              type="datetime-local"
              required
              value={formData.startDate as string}
              onChange={(e) => handleChange('startDate', e.target.value)}
              className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-primary-300 mb-2">
              End Date & Time <span className="text-red-400">*</span>
            </label>
            <input
              type="datetime-local"
              required
              value={formData.endDate as string}
              onChange={(e) => handleChange('endDate', e.target.value)}
              className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-primary-300 mb-2">
              Registration Deadline
            </label>
            <input
              type="datetime-local"
              value={formData.registrationDeadline as string}
              onChange={(e) => handleChange('registrationDeadline', e.target.value)}
              className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="bg-primary-900 border border-primary-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-primary-100 mb-6">Location</h2>
        
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-primary-300 mb-2">
              Location Type <span className="text-red-400">*</span>
            </label>
            <div className="flex gap-4">
              {['physical', 'virtual', 'hybrid'].map((type) => (
                <label key={type} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="locationType"
                    value={type}
                    checked={formData.locationType === type}
                    onChange={(e) => handleChange('locationType', e.target.value)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-sm text-primary-300 capitalize">{type}</span>
                </label>
              ))}
            </div>
          </div>

          {(formData.locationType === 'physical' || formData.locationType === 'hybrid') && (
            <>
              <div>
                <label className="block text-sm font-medium text-primary-300 mb-2">
                  Venue Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.locationName}
                  onChange={(e) => handleChange('locationName', e.target.value)}
                  className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 placeholder:text-primary-500 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="Enter venue name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-primary-300 mb-2">
                  Full Address
                </label>
                <textarea
                  value={formData.locationAddress}
                  onChange={(e) => handleChange('locationAddress', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 placeholder:text-primary-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  placeholder="Enter full address"
                />
              </div>
            </>
          )}

          {(formData.locationType === 'virtual' || formData.locationType === 'hybrid') && (
            <div>
              <label className="block text-sm font-medium text-primary-300 mb-2">
                Virtual Link <span className="text-red-400">*</span>
              </label>
              <input
                type="url"
                required
                value={formData.virtualLink}
                onChange={(e) => handleChange('virtualLink', e.target.value)}
                className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 placeholder:text-primary-500 focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="https://zoom.us/j/..."
              />
            </div>
          )}
        </div>
      </section>

      {/* Capacity & Registration */}
      <section className="bg-primary-900 border border-primary-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-primary-100 mb-6">Capacity & Registration</h2>
        
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-primary-300 mb-2">
              Maximum Capacity
            </label>
            <input
              type="number"
              min="1"
              value={formData.maxCapacity || ''}
              onChange={(e) => handleChange('maxCapacity', e.target.value ? parseInt(e.target.value) : undefined)}
              className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 placeholder:text-primary-500 focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="Leave empty for unlimited"
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="registrationEnabled"
              checked={formData.registrationEnabled}
              onChange={(e) => handleChange('registrationEnabled', e.target.checked)}
              className="w-4 h-4 text-blue-600"
            />
            <label htmlFor="registrationEnabled" className="text-sm text-primary-300 cursor-pointer">
              Enable registration for this event
            </label>
          </div>
        </div>
      </section>

      {/* Organizer Information */}
      <section className="bg-primary-900 border border-primary-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-primary-100 mb-6">Organizer Information</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-primary-300 mb-2">
              Organizer Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.organizerName}
              onChange={(e) => handleChange('organizerName', e.target.value)}
              className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 placeholder:text-primary-500 focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-primary-300 mb-2">
              Organizer Email <span className="text-red-400">*</span>
            </label>
            <input
              type="email"
              required
              value={formData.organizerEmail}
              onChange={(e) => handleChange('organizerEmail', e.target.value)}
              className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 placeholder:text-primary-500 focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-primary-300 mb-2">
              Organizer Phone
            </label>
            <input
              type="tel"
              value={formData.organizerPhone}
              onChange={(e) => handleChange('organizerPhone', e.target.value)}
              className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 placeholder:text-primary-500 focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="+1 (555) 123-4567"
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-primary-900 border border-primary-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-primary-100 mb-6">Pricing</h2>
        
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="isPaid"
              checked={formData.isPaid}
              onChange={(e) => handleChange('isPaid', e.target.checked)}
              className="w-4 h-4 text-blue-600"
            />
            <label htmlFor="isPaid" className="text-sm text-primary-300 cursor-pointer">
              This is a paid event
            </label>
          </div>

          {formData.isPaid && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-primary-300 mb-2">
                  Price (in cents) <span className="text-red-400">*</span>
                </label>
                <input
                  type="number"
                  required={formData.isPaid}
                  min="1"
                  value={formData.price || ''}
                  onChange={(e) => handleChange('price', e.target.value ? parseInt(e.target.value) : undefined)}
                  className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 placeholder:text-primary-500 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="2000 (for $20.00)"
                />
                <p className="mt-1 text-xs text-primary-500">Enter price in cents (e.g., 2000 = {getCurrencyExample()})</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-primary-300 mb-2">
                  Currency
                </label>
                <select
                  value={formData.currency}
                  onChange={(e) => handleChange('currency', e.target.value)}
                  className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 focus:outline-none focus:border-blue-500 transition-colors"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="INR">INR</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Status & Visibility */}
      <section className="bg-primary-900 border border-primary-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-primary-100 mb-6">Status & Visibility</h2>
        
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-primary-300 mb-2">
              Event Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value)}
              className="w-full px-4 py-2.5 bg-primary-800 border border-primary-700 rounded-lg text-primary-200 focus:outline-none focus:border-blue-500 transition-colors"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="isPublic"
              checked={formData.isPublic}
              onChange={(e) => handleChange('isPublic', e.target.checked)}
              className="w-4 h-4 text-blue-600"
            />
            <label htmlFor="isPublic" className="text-sm text-primary-300 cursor-pointer">
              Make this event public
            </label>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="isFeatured"
              checked={formData.isFeatured}
              onChange={(e) => handleChange('isFeatured', e.target.checked)}
              className="w-4 h-4 text-blue-600"
            />
            <label htmlFor="isFeatured" className="text-sm text-primary-300 cursor-pointer">
              Feature this event
            </label>
          </div>
        </div>
      </section>

      {/* Form Actions */}
      <div className="flex items-center justify-end gap-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-2.5 bg-primary-800 hover:bg-primary-700 border border-primary-700 text-primary-300 rounded-lg transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              {mode === 'create' ? 'Creating...' : 'Updating...'}
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              {mode === 'create' ? 'Create Event' : 'Update Event'}
            </>
          )}
        </button>
      </div>
    </form>
  );
}
