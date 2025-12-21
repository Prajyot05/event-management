'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useEvents } from '@/lib/hooks/use-events';
import { formatDate, getRelativeTime } from '@/lib/utils/helpers';

export function NotificationButton() {
  const [showNotifications, setShowNotifications] = useState(false);

  // Fetch recent events for notifications
  const { data: recentEventsData } = useEvents({ 
    status: 'published', 
    limit: 5,
    page: 1
  });

  return (
    <div className="relative">
      <button 
        onClick={() => setShowNotifications(!showNotifications)}
        className="p-2 hover:bg-primary-800 rounded-lg transition-colors relative"
      >
        {recentEventsData?.items && recentEventsData.items.length > 0 && (
          <div className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full" />
        )}
        <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      </button>

      {showNotifications && (
        <>
          {/* Backdrop - closes notification when clicking outside */}
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setShowNotifications(false)}
            aria-hidden="true"
          />
          {/* Notification dropdown */}
          <div className="absolute right-0 top-full mt-2 w-96 bg-primary-900 border border-primary-800 rounded-lg shadow-xl z-50 overflow-hidden">
            <div className="px-4 py-3 border-b border-primary-800 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-primary-200">Recent Events</h3>
              <span className="text-xs text-primary-500">
                {recentEventsData?.items.length || 0} new
              </span>
            </div>
            
            <div className="max-h-96 overflow-y-auto scrollbar-thin">
              {recentEventsData?.items && recentEventsData.items.length > 0 ? (
                recentEventsData.items.map((event) => (
                  <Link
                    key={event.id}
                    href={`/events/${event.id}`}
                    onClick={() => setShowNotifications(false)}
                    className="block px-4 py-3 hover:bg-primary-800/50 transition-colors border-b border-primary-800 last:border-0"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-xs flex-shrink-0">
                        {event.title.substring(0, 2).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-primary-200 truncate">
                          {event.title}
                        </div>
                        <div className="text-xs text-primary-400 mt-0.5">
                          {event.category} • {formatDate(event.startDate)}
                        </div>
                        <div className="text-xs text-primary-500 mt-1">
                          Published {getRelativeTime(event.createdAt)}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="px-4 py-8 text-center text-primary-500 text-sm">
                  No recent events
                </div>
              )}
            </div>

            {recentEventsData?.items && recentEventsData.items.length > 0 && (
              <div className="px-4 py-3 border-t border-primary-800">
                <Link
                  href="/events"
                  onClick={() => setShowNotifications(false)}
                  className="text-sm text-blue-500 hover:text-blue-400 transition-colors"
                >
                  View all events →
                </Link>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
