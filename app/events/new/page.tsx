'use client';

import EventForm from '@/components/forms/event-form';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Breadcrumb } from '@/components/ui/breadcrumb';

export default function CreateEventPage() {
  return (
    <div className="min-h-screen bg-primary-950">
      {/* Header */}
      <header className="border-b border-primary-800 bg-primary-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1200px] mx-auto px-6 py-4">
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
              { label: 'Create Event' }
            ]} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1200px] mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-primary-100 mb-2">Create New Event</h1>
          <p className="text-primary-400 mb-8">Fill in the details below to create a new event</p>
          
          <EventForm mode="create" />
        </motion.div>
      </main>
    </div>
  );
}
