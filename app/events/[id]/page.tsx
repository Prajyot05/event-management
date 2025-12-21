'use client';

import { use } from 'react';
import { useEvent, useDeleteEvent } from '@/lib/hooks/use-events';
import { DetailSkeleton } from '@/components/ui/skeleton';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Edit2,
  Archive,
  Trash2,
  DollarSign,
  TrendingUp,
  UserCheck,
  ArrowLeft,
  Globe,
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { formatDate, formatTime, formatPrice, getStatusColor, tagsFromString } from '@/lib/utils/helpers';
import { toast } from 'sonner';
import { NotificationButton } from '@/components/ui/notification-button';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { WalletConnectButton } from '@/components/solana/wallet-connect-button';
import { NFTGallery } from '@/components/solana/nft-gallery';

type PageProps = {
  params: Promise<{ id: string }>;
};

export default function EventDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const eventId = parseInt(id, 10);
  
  const { data: event, isLoading, error } = useEvent(eventId);
  const deleteMutation = useDeleteEvent();

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
      return;
    }

    try {
      await deleteMutation.mutateAsync(eventId);
      toast.success('Event deleted successfully');
      router.push('/events');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to delete event');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-primary-950">
        <div className="max-w-[1600px] mx-auto px-6 py-8">
          <DetailSkeleton />
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen bg-primary-950 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-semibold text-primary-200 mb-2">Event not found</div>
          <div className="text-primary-500 mb-6">{error?.message || 'The requested event does not exist'}</div>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  const tags = tagsFromString(event.tags);
  const eventDate = new Date(event.startDate);
  const endDate = new Date(event.endDate);

  return (
    <div className="min-h-screen bg-primary-950">
      {/* Header */}
      <header className="border-b border-primary-800 bg-primary-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/events"
                className="p-2 hover:bg-primary-800 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-primary-400" />
              </Link>
              <Breadcrumb items={[
                { label: 'Home', href: '/' },
                { label: 'Events', href: '/events' },
                { label: 'Event Details' }
              ]} />
            </div>
            
            <div className="flex items-center gap-4">
              {/* <div className="relative">
                <input
                  type="text"
                  placeholder="Search for anything"
                  className="w-64 pl-10 pr-4 py-2 bg-primary-800 border border-primary-700 rounded-lg text-sm text-primary-200 placeholder:text-primary-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-400">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div> */}

              <NotificationButton />
              
              <div className="flex items-center gap-3 pl-4 border-l border-primary-800">
                <div className="text-right">
                  <div className="text-sm font-medium text-primary-200">Admin</div>
                  <div className="text-xs text-primary-500">Master Admin</div>
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                  AD
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Event Image and Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-primary-900 border border-primary-800 rounded-lg overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-64 bg-gradient-to-br from-blue-500/20 to-purple-600/20">
                {event.imageUrl ? (
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Calendar className="w-16 h-16 text-primary-700" />
                  </div>
                )}
              </div>

              {/* Event Header */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center">
                      <span className="text-white font-semibold text-lg">
                        {event.title.substring(0, 2).toUpperCase()}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-sm font-medium ${getStatusColor(event.status)}`}>
                      ● {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                    </span>
                    
                    <Link
                      href={`/events/${event.id}/edit`}
                      className="p-2 hover:bg-primary-800 rounded-lg transition-colors"
                      title="Edit event"
                    >
                      <Edit2 className="w-4 h-4 text-primary-400" />
                    </Link>
                    
                    {/* <button
                      className="p-2 hover:bg-primary-800 rounded-lg transition-colors"
                      title="Archive event"
                    >
                      <Archive className="w-4 h-4 text-primary-400" />
                    </button> */}
                    
                    <button
                      onClick={handleDelete}
                      disabled={deleteMutation.isPending}
                      className="p-2 hover:bg-red-900/20 rounded-lg transition-colors disabled:opacity-50"
                      title="Delete event"
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                  </div>
                </div>

                <h1 className="text-2xl font-bold text-primary-100 mb-2">
                  {event.title}
                </h1>

                <p className="text-primary-400 leading-relaxed mb-6">
                  {event.description}
                </p>

                {/* Event Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-start gap-3 p-3 bg-primary-800/50 rounded-lg">
                    <Calendar className="w-5 h-5 text-blue-400 mt-0.5" />
                    <div>
                      <div className="text-xs text-primary-500 mb-1">Date</div>
                      <div className="text-sm text-primary-200">
                        {formatDate(event.startDate, 'long')}
                      </div>
                      <div className="text-xs text-primary-400">
                        {formatTime(event.startDate)} - {formatTime(event.endDate)} (GMT-6 Central Time)
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-primary-800/50 rounded-lg">
                    {event.locationType === 'virtual' ? (
                      <Globe className="w-5 h-5 text-green-400 mt-0.5" />
                    ) : (
                      <MapPin className="w-5 h-5 text-red-400 mt-0.5" />
                    )}
                    <div>
                      <div className="text-xs text-primary-500 mb-1">Location</div>
                      <div className="text-sm text-primary-200">
                        {event.locationName || 'Virtual Event'}
                      </div>
                      {event.locationAddress && (
                        <div className="text-xs text-primary-400">{event.locationAddress}</div>
                      )}
                      {event.virtualLink && (
                        <a href={event.virtualLink} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:underline">
                          Join virtually
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-primary-800/50 rounded-lg">
                    <Users className="w-5 h-5 text-purple-400 mt-0.5" />
                    <div>
                      <div className="text-xs text-primary-500 mb-1">Capacity</div>
                      <div className="text-sm text-primary-200">
                        {event.currentAttendees || 0} / {event.maxCapacity || '∞'} attendees
                      </div>
                      {event.maxCapacity && (
                        <div className="text-xs text-primary-400">
                          {Math.round(((event.currentAttendees || 0) / event.maxCapacity) * 100)}% filled
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 bg-primary-800/50 rounded-lg">
                    <DollarSign className="w-5 h-5 text-yellow-400 mt-0.5" />
                    <div>
                      <div className="text-xs text-primary-500 mb-1">Pricing</div>
                      <div className="text-sm text-primary-200">
                        {event.isPaid && event.price 
                          ? formatPrice(event.price, event.currency || 'USD')
                          : 'Free'}
                      </div>
                      {event.registrationEnabled && (
                        <div className="text-xs text-green-400">Registration open</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Category */}
                <div className="mb-6">
                  <div className="text-xs text-primary-500 mb-2">Category</div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm">
                      {event.category}
                    </span>
                    <span className="px-3 py-1 bg-primary-800 text-primary-300 rounded-full text-sm">
                      {event.locationType}
                    </span>
                  </div>
                </div>

                {/* Organizer Info */}
                <div className="border-t border-primary-800 pt-6">
                  <div className="text-xs text-primary-500 mb-3">Organizer</div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-semibold">
                      {event.organizerName.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-primary-200">{event.organizerName}</div>
                      <div className="text-xs text-primary-400">{event.organizerEmail}</div>
                      {event.organizerPhone && (
                        <div className="text-xs text-primary-500">{event.organizerPhone}</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Tags Section */}
            {tags.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-primary-900 border border-primary-800 rounded-lg p-6"
              >
                <h3 className="text-sm font-medium text-primary-300 mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-primary-800 hover:bg-primary-700 text-primary-300 rounded-lg text-sm transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Right Column - Event Summary */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-primary-900 border border-primary-800 rounded-lg p-6 sticky top-24"
            >
              <h3 className="text-lg font-semibold text-primary-100 mb-6">Event Summary</h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-500/10 mb-3">
                    <Users className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="text-xs text-primary-500 mb-1">Total Attendees</div>
                  <div className="text-2xl font-bold text-primary-100">
                    {event.currentAttendees?.toLocaleString() || 0}
                  </div>
                </div>

                {event.isPaid && event.price && (
                  <div>
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-green-500/10 mb-3">
                      <DollarSign className="w-6 h-6 text-green-400" />
                    </div>
                    <div className="text-xs text-primary-500 mb-1">Estimated Revenue</div>
                    <div className="text-2xl font-bold text-primary-100">
                      {formatPrice((event.currentAttendees || 0) * event.price, event.currency || 'USD')}
                    </div>
                  </div>
                )}

                {event.maxCapacity && (
                  <div>
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-purple-500/10 mb-3">
                      <TrendingUp className="w-6 h-6 text-purple-400" />
                    </div>
                    <div className="text-xs text-primary-500 mb-1">Capacity Used</div>
                    <div className="text-2xl font-bold text-primary-100">
                      {Math.round(((event.currentAttendees || 0) / event.maxCapacity) * 100)}%
                    </div>
                  </div>
                )}

                <div className="pt-6 border-t border-primary-800">
                  <div className="text-xs text-primary-500 mb-2">Created</div>
                  <div className="text-sm text-primary-300">
                    {formatDate(event.createdAt, 'long')}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-primary-500 mb-2">Last Updated</div>
                  <div className="text-sm text-primary-300">
                    {formatDate(event.updatedAt, 'long')}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* NFT Gallery Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8"
          >
            <div className="bg-primary-900 border border-primary-800 rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-primary-100 mb-1">
                    Your NFT Collection
                  </h2>
                  <p className="text-sm text-primary-400">
                    View NFTs from your connected Solana wallet
                  </p>
                </div>
                <WalletConnectButton />
              </div>
              
              <NFTGallery />
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
