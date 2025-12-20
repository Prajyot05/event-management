'use client';

import EventForm from '@/components/forms/event-form';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function CreateEventPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1200px] mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link
              href="/events"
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
                <span className="text-slate-200">Create Event</span>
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
          <h1 className="text-3xl font-bold text-slate-100 mb-2">Create New Event</h1>
          <p className="text-slate-400 mb-8">Fill in the details below to create a new event</p>
          
          <EventForm mode="create" />
        </motion.div>
      </main>
    </div>
  );
}
