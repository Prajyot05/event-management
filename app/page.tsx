'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Github } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-primary-950 text-primary-200">
      {/* Subtle grid background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(148, 163, 184, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(148, 163, 184, 0.1) 1px, transparent 1px)`,
          backgroundSize: '64px 64px'
        }} />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 border-b border-primary-800/50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-primary-100">
            <div className="w-7 h-7 rounded bg-blue-600 flex items-center justify-center">
              <Calendar className="w-4 h-4 text-white" />
            </div>
            EventManager
          </div>
          <Link 
            href="/events" 
            className="flex items-center gap-2 px-4 py-1.5 bg-primary-800 hover:bg-primary-700 text-primary-200 rounded-md text-sm font-medium transition-colors border border-primary-700"
          >
            View Events
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Hero */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="pt-24 pb-16"
        >
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
              Full-Stack Event<br/>Management System
            </h1>
            <p className="text-lg text-primary-400 mb-8 leading-relaxed">
              A complete CRUD application built with Next.js, TypeScript, and PostgreSQL. 
              Features include real-time search, pagination, form validation, and a modern dashboard interface.
            </p>
            <div className="flex items-center gap-4">
              <Link 
                href="/events" 
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors inline-flex items-center gap-2"
              >
                View Events
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a 
                href="https://github.com/Prajyot05/event-management" 
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-primary-800 hover:bg-primary-700 text-primary-200 rounded-lg font-medium transition-colors inline-flex items-center gap-2 border border-primary-700"
              >
                <Github className="w-4 h-4" />
                Source Code
              </a>
            </div>
          </div>
        </motion.div>

        {/* Tech Stack & Features */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="py-16 border-t border-primary-800/50"
        >
          <div className="grid md:grid-cols-2 gap-16">
            {/* Tech Stack */}
            <div>
              <h2 className="text-sm font-semibold text-primary-500 uppercase tracking-wider mb-6">Technology Stack</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2" />
                  <div>
                    <div className="font-medium text-primary-200">Next.js 14 & React 18</div>
                    <div className="text-sm text-primary-500">App Router with Server Components</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2" />
                  <div>
                    <div className="font-medium text-primary-200">TypeScript</div>
                    <div className="text-sm text-primary-500">Strict type safety throughout</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2" />
                  <div>
                    <div className="font-medium text-primary-200">PostgreSQL & Drizzle ORM</div>
                    <div className="text-sm text-primary-500">Hosted on Neon serverless database</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2" />
                  <div>
                    <div className="font-medium text-primary-200">TanStack Query & Zod</div>
                    <div className="text-sm text-primary-500">Data fetching and schema validation</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2" />
                  <div>
                    <div className="font-medium text-primary-200">Tailwind CSS & Framer Motion</div>
                    <div className="text-sm text-primary-500">Styling and animations</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2" />
                  <div>
                    <div className="font-medium text-primary-200">Solana & Metaplex</div>
                    <div className="text-sm text-primary-500">Web3 wallet integration and NFT fetching</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div>
              <h2 className="text-sm font-semibold text-primary-500 uppercase tracking-wider mb-6">Key Features</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <div className="font-medium text-primary-200">Complete CRUD Operations</div>
                    <div className="text-sm text-primary-500">Create, read, update, and delete events</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <div className="font-medium text-primary-200">Debounced Search</div>
                    <div className="text-sm text-primary-500">Real-time filtering with 500ms debounce</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <div className="font-medium text-primary-200">Dynamic Forms</div>
                    <div className="text-sm text-primary-500">Multi-step validation with conditional fields</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <div className="font-medium text-primary-200">Notification System</div>
                    <div className="text-sm text-primary-500">Recent events with relative timestamps</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <div className="font-medium text-primary-200">Responsive Design</div>
                    <div className="text-sm text-primary-500">Custom scrollbars and dark theme</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2" />
                  <div>
                    <div className="font-medium text-primary-200">Solana NFT Gallery</div>
                    <div className="text-sm text-primary-500">Connect wallet and view NFTs on devnet</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="py-16 border-t border-primary-800/50"
        >
          <div className="grid grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-white mb-1">5</div>
              <div className="text-sm text-primary-500">API Endpoints</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">12+</div>
              <div className="text-sm text-primary-500">Reusable Components</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">100%</div>
              <div className="text-sm text-primary-500">TypeScript Coverage</div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t border-primary-800/50 mt-24 relative z-10">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between text-sm text-primary-500">
          <div>Built with Next.js 14</div>
          <div className="flex items-center gap-1.5">
            <span>Designed & developed by</span>
            <Link href="https://projo.dev/" target='_blank' className="text-primary-300 font-medium">Prajyot Tayde</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}


