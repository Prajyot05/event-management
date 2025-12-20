'use client';

import { use } from 'react';
import EventForm from '@/components/forms/event-form';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

type PageProps = {
  params: Promise<{ id: string }>;
};

export default function EditEventPage({ params }: PageProps) {
  const { id } = use(params);
  const eventId = parseInt(id, 10);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1200px] mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link
              href={`/events/${id}`}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-slate-400" />
            </Link>
            <div>
              <div className="text-sm text-slate-400 mb-1">
                <Link href="/" className="hover:text-slate-300">Event Management</Link>
                <span className="mx-2">/</span>
                <Link href="/events" className="hover:text-slate-300">Events</Link>
                <span className="mx-2">/</span>
                <span className="text-slate-200">Edit Event</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1200px] mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-slate-100 mb-2">Edit Event</h1>
          <p className="text-slate-400 mb-8">Update the event details below</p>
          
          <EventForm mode="edit" eventId={eventId} />
        </motion.div>
      </main>
    </div>
  );
}
