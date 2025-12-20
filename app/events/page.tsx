'use client';

import { useState } from 'react';
import { useEvents } from '@/lib/hooks/use-events';
import { StatsCard } from '@/components/ui/stats-card';
import { TableSkeleton, StatsCardsSkeleton } from '@/components/ui/skeleton';
import { 
  Calendar, 
  Clock, 
  Ban, 
  ListChecks,
  Search,
  Filter,
  Download,
  Plus,
  MoreHorizontal,
  MapPin,
  Users
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { formatDate, getStatusColor, truncate, formatTime } from '@/lib/utils/helpers';
import type { EventStatus } from '@/lib/types';

export default function EventsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<EventStatus | ''>('');

  const { data, isLoading, error } = useEvents({
    page,
    limit: 10,
    search: search || undefined,
    status: statusFilter || undefined,
  });

  // Fetch stats for each status
  const { data: upcomingData } = useEvents({ status: 'published', limit: 1 });
  const { data: ongoingData } = useEvents({ status: 'published', limit: 1 });
  const { data: cancelledData } = useEvents({ status: 'cancelled', limit: 1 });

  const stats = {
    total: data?.pagination.totalItems || 0,
    upcoming: upcomingData?.pagination.totalItems || 0,
    ongoing: ongoingData?.pagination.totalItems || 0,
    cancelled: cancelledData?.pagination.totalItems || 0,
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-400 mb-1">
                <Link href="/" className="hover:text-slate-300">Event Management</Link>
                <span className="mx-2">/</span>
                <span className="text-slate-200">Events</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search for anything"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-64 pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              
              <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors relative">
                <div className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full" />
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              
              <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
                <div className="text-right">
                  <div className="text-sm font-medium text-slate-200">Hailey Carter</div>
                  <div className="text-xs text-slate-500">Master Admin</div>
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                  HC
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-6 py-8">
        {/* Event Overview Section */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-slate-100">Event Overview</h2>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 text-sm bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors">
                1D
              </button>
              <button className="px-3 py-1.5 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                7D
              </button>
              <button className="px-3 py-1.5 text-sm bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors">
                1M
              </button>
              <button className="px-3 py-1.5 text-sm bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors">
                3M
              </button>
              <button className="px-3 py-1.5 text-sm bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors">
                Custom
              </button>
              <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors ml-2">
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>
          </div>

          {isLoading ? (
            <StatsCardsSkeleton />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                icon={ListChecks}
                title="Total events"
                value={stats.total}
                change={10}
                changeLabel="From last week"
                iconColor="text-orange-500"
                iconBgColor="bg-orange-500/10"
              />
              <StatsCard
                icon={Calendar}
                title="Upcoming events"
                value={stats.upcoming}
                change={12}
                changeLabel="From last week"
                iconColor="text-blue-500"
                iconBgColor="bg-blue-500/10"
              />
              <StatsCard
                icon={Clock}
                title="Ongoing events"
                value={stats.ongoing}
                change={-12}
                changeLabel="From last week"
                iconColor="text-green-500"
                iconBgColor="bg-green-500/10"
              />
              <StatsCard
                icon={Ban}
                title="Cancelled events"
                value={stats.cancelled}
                change={5}
                changeLabel="From last week"
                iconColor="text-red-500"
                iconBgColor="bg-red-500/10"
              />
            </div>
          )}
        </section>

        {/* Events Table Section */}
        <section>
          <div className="bg-slate-900 border border-slate-800 rounded-lg">
            {/* Table Header */}
            <div className="px-6 py-4 border-b border-slate-800">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-100">
                  Events <span className="text-slate-500">({data?.pagination.totalItems || 0})</span>
                </h3>
                
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search by event, location"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-64 pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  
                  <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-sm text-slate-300 transition-colors">
                    <Filter className="w-4 h-4" />
                    Filter
                  </button>
                  
                  <button className="p-2 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors">
                    <Download className="w-4 h-4 text-slate-400" />
                  </button>
                  
                  <Link
                    href="/events/new"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium text-white transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Create Event
                  </Link>
                </div>
              </div>
            </div>

            {/* Table Content */}
            <div className="overflow-x-auto">
              {isLoading ? (
                <div className="p-6">
                  <TableSkeleton />
                </div>
              ) : error ? (
                <div className="p-12 text-center">
                  <div className="text-red-500 mb-2">Failed to load events</div>
                  <div className="text-sm text-slate-500">{error.message}</div>
                </div>
              ) : !data?.items.length ? (
                <div className="p-12 text-center">
                  <Calendar className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                  <div className="text-slate-400 mb-2">No events found</div>
                  <div className="text-sm text-slate-500">Create your first event to get started</div>
                </div>
              ) : (
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-800">
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                        Event Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                        Date & Time
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                        Location
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                        Attendees
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {data.items.map((event, index) => (
                      <motion.tr
                        key={event.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="hover:bg-slate-800/50 transition-colors group"
                      >
                        <td className="px-6 py-4">
                          <Link href={`/events/${event.id}`} className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                              {event.title.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <div className="font-medium text-slate-200 group-hover:text-blue-400 transition-colors">
                                {truncate(event.title, 40)}
                              </div>
                              <div className="text-xs text-slate-500">{event.category}</div>
                            </div>
                          </Link>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-slate-300">{formatDate(event.startDate)}</div>
                          <div className="text-xs text-slate-500">
                            {new Date(event.startDate).toLocaleTimeString('en-US', { 
                              hour: 'numeric', 
                              minute: '2-digit',
                              hour12: true 
                            })}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1 text-sm text-slate-300">
                            <MapPin className="w-3 h-3 text-slate-500" />
                            {event.locationName || 'Virtual'}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1 text-sm text-slate-300">
                            <Users className="w-3 h-3 text-slate-500" />
                            {event.currentAttendees || 0}
                            {event.maxCapacity && `/${event.maxCapacity}`}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                            <span className="w-1.5 h-1.5 rounded-full bg-current" />
                            {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
                            <MoreHorizontal className="w-4 h-4 text-slate-400" />
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {/* Pagination */}
            {data && data.pagination.totalPages > 1 && (
              <div className="px-6 py-4 border-t border-slate-800 flex items-center justify-between">
                <div className="text-sm text-slate-500">
                  Showing {((page - 1) * 10) + 1} to {Math.min(page * 10, data.pagination.totalItems)} of {data.pagination.totalItems} results
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={!data.pagination.hasPreviousPage}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed text-slate-300 rounded-lg text-sm transition-colors"
                  >
                    Previous
                  </button>
                  {[...Array(data.pagination.totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                        page === i + 1
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                      }`}
                    >
                      {i + 1}
                    </button>
                  )).slice(0, 5)}
                  <button
                    onClick={() => setPage(p => p + 1)}
                    disabled={!data.pagination.hasNextPage}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed text-slate-300 rounded-lg text-sm transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
