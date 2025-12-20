# Event Management System

A full-stack event management platform built with Next.js, TypeScript, and PostgreSQL.

## Features

- Full CRUD operations for events
- Advanced filtering and search
- Real-time validation with Zod
- Optimistic updates with React Query
- Dark mode UI
- Support for physical, virtual, and hybrid events
- Capacity and attendee management
- Pricing support with multiple currencies

## Tech Stack

- **Next.js 16** with App Router
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **TanStack Query**
- **Drizzle ORM** with PostgreSQL
- **Neon DB** (serverless Postgres)
- **Zod** for validation

## Getting Started

### Prerequisites

- Node.js 18+
- Neon DB account (free tier works)

### Setup

1. Clone and install dependencies:
   ```bash
   npm install
   ```

2. Set up your database:
   - Create a project at [neon.tech](https://neon.tech)
   - Copy your connection string

3. Create `.env.local`:
   ```env
   DATABASE_URL="postgresql://neondb_owner:npg_5ygFHtj6ClmW@ep-winter-wave-ahzs8oxi-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
   ```

4. Push the schema to your database:
   ```bash
   npm run db:push
   ```

5. Start the dev server:
   ```bash
   npm run dev
   ```

Visit `http://localhost:3000` to see the app.

## Database Schema

Events table includes:
- Basic info (title, description, slug)
- Date/time fields
- Location (physical/virtual/hybrid)
- Capacity tracking
- Organizer details
- Pricing info
- Status and visibility flags

Check [lib/db/schema.ts](lib/db/schema.ts) for the full schema.

## API Routes

- `GET /api/events` - List events (supports pagination, search, filters)
- `POST /api/events` - Create event
- `GET /api/events/[id]` - Get single event
- `PUT /api/events/[id]` - Update event
- `DELETE /api/events/[id]` - Delete event

## Scripts

```bash
npm run dev          # Development server
npm run build        # Production build
npm run start        # Production server
npm run db:push      # Update database schema
npm run db:studio    # Open database GUI
```

## Project Structure

- `/app` - Next.js pages and API routes
- `/components` - React components
- `/lib/db` - Database schema and connection
- `/lib/services` - Business logic layer
- `/lib/validators` - Zod validation schemas
- `/lib/hooks` - React Query hooks
- `/lib/types` - TypeScript types

---

Built by Prajyot Tayde
