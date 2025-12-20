# Event Management System

A professional, production-grade event management platform built with Next.js, TypeScript, and modern web technologies. This project demonstrates clean architecture, strong type safety, and comprehensive feature implementation.

## 🌟 Features

### Core Functionality
- ✅ **Full CRUD Operations** - Create, Read, Update, Delete events
- ✅ **Advanced Filtering** - Search, category filter, status filter
- ✅ **Pagination** - Efficient data loading with pagination
- ✅ **Real-time Validation** - Comprehensive Zod validation
- ✅ **Optimistic Updates** - Instant UI feedback with React Query
- ✅ **Responsive Design** - Mobile, tablet, and desktop support

### Event Features
- 📅 **Flexible Event Types** - Physical, virtual, and hybrid events
- 🎫 **Capacity Management** - Track attendees and manage capacity
- 💰 **Pricing Support** - Free and paid events with multi-currency
- 🏷️ **Tagging System** - Organize events with custom tags
- 📊 **Event Stats** - Real-time attendee counts and revenue tracking
- 🎯 **Status Management** - Draft, published, cancelled, completed states

### UI/UX Excellence
- 🎨 **Dark Mode Design** - Beautiful dark theme matching Figma designs
- ✨ **Smooth Animations** - Framer Motion powered transitions
- 🔔 **Toast Notifications** - User-friendly feedback system
- ⚡ **Loading States** - Skeleton loaders and loading indicators
- 🎭 **Error Handling** - Graceful error states throughout

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Full type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library
- **TanStack Query (React Query)** - Data fetching and caching
- **Sonner** - Toast notifications
- **Lucide React** - Modern icon library

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Drizzle ORM** - Type-safe database ORM
- **MySQL** - Relational database (PlanetScale compatible)
- **Zod** - Runtime validation

### Development Tools
- **Drizzle Kit** - Database migrations
- **ESLint** - Code linting
- **TypeScript** - Type checking

## 📁 Project Structure

```
hiring-task/
├── app/
│   ├── api/
│   │   └── events/
│   │       ├── route.ts              # GET /api/events, POST /api/events
│   │       └── [id]/
│   │           └── route.ts          # GET, PUT, DELETE /api/events/:id
│   ├── events/
│   │   ├── page.tsx                  # Events list page
│   │   ├── new/
│   │   │   └── page.tsx              # Create event page
│   │   └── [id]/
│   │       ├── page.tsx              # Event detail page
│   │       └── edit/
│   │           └── page.tsx          # Edit event page
│   ├── layout.tsx                    # Root layout
│   ├── page.tsx                      # Home (redirects to /events)
│   └── globals.css                   # Global styles
├── components/
│   ├── forms/
│   │   └── event-form.tsx            # Reusable event form
│   └── ui/
│       ├── stats-card.tsx            # Statistics card component
│       └── skeleton.tsx              # Loading skeletons
├── lib/
│   ├── db/
│   │   ├── schema.ts                 # Database schema definition
│   │   └── index.ts                  # Database connection
│   ├── validators/
│   │   └── event.validator.ts        # Zod validation schemas
│   ├── services/
│   │   └── event.service.ts          # Business logic layer
│   ├── hooks/
│   │   └── use-events.ts             # React Query hooks
│   ├── providers/
│   │   └── query-provider.tsx        # React Query provider
│   ├── types/
│   │   └── index.ts                  # TypeScript type definitions
│   └── utils/
│       └── helpers.ts                # Utility functions
├── drizzle.config.ts                 # Drizzle configuration
├── .env.local                        # Environment variables
├── .env.local.example                # Environment template
├── package.json                      # Dependencies and scripts
└── README.md                         # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- MySQL database (local or PlanetScale)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd hiring-task
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```

   Edit `.env.local` and add your database connection string:
   ```env
   DATABASE_URL="mysql://username:password@host/database?ssl={"rejectUnauthorized":true}"
   ```

   **For PlanetScale:**
   - Create a database at [planetscale.com](https://planetscale.com)
   - Copy the connection string from your database dashboard
   - Use the format: `mysql://username:password@host/database?ssl={"rejectUnauthorized":true}`

   **For Local MySQL:**
   ```env
   DATABASE_URL="mysql://root:password@localhost:3306/events_db"
   ```

4. **Push database schema**
   ```bash
   npm run db:push
   ```

   This will create all necessary tables in your database.

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📊 Database Schema

The event schema includes:

- **Core Fields**: title, description, slug
- **Timing**: startDate, endDate, registrationDeadline
- **Location**: locationType, locationName, locationAddress, virtualLink
- **Capacity**: maxCapacity, currentAttendees, registrationEnabled
- **Categorization**: category, tags
- **Status**: status (draft/published/cancelled/completed)
- **Visibility**: isPublic, isFeatured
- **Organizer**: organizerName, organizerEmail, organizerPhone
- **Pricing**: isPaid, price, currency
- **Media**: imageUrl
- **Audit**: createdAt, updatedAt

See [lib/db/schema.ts](lib/db/schema.ts) for complete schema definition.

## 🎯 API Endpoints

### GET /api/events
Fetch all events with optional filtering and pagination.

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)
- `search` - Search by title, description, or organizer
- `category` - Filter by category
- `status` - Filter by status (draft/published/cancelled/completed)
- `featured` - Filter featured events

**Response:**
```json
{
  "success": true,
  "data": {
    "items": [...],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalItems": 50,
      "itemsPerPage": 10,
      "hasNextPage": true,
      "hasPreviousPage": false
    }
  }
}
```

### POST /api/events
Create a new event.

### GET /api/events/:id
Fetch a single event by ID.

### PUT /api/events/:id
Update an existing event.

### DELETE /api/events/:id
Delete an event.

## 🎨 UI Design

The application follows a dark, modern design with:

- **Color Scheme**: Dark navy/slate backgrounds with blue accent colors
- **Typography**: Clean, readable fonts with proper hierarchy
- **Components**: Card-based layouts, subtle shadows, smooth transitions
- **Responsive**: Mobile-first design that adapts to all screen sizes
- **Accessibility**: Semantic HTML, proper ARIA labels, keyboard navigation

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm run start        # Start production server

# Database
npm run db:generate  # Generate migration files
npm run db:migrate   # Run migrations
npm run db:push      # Push schema to database
npm run db:studio    # Open Drizzle Studio (database GUI)

# Code Quality
npm run lint         # Run ESLint
```

## 🏗️ Architecture Decisions

### Type Safety
- **No `any` types** - Strict TypeScript configuration
- **Type aliases only** - Following requirements, no interfaces
- **Zod validation** - Runtime type validation for API inputs
- **Drizzle ORM** - Type-safe database queries

### Code Organization
- **Service Layer** - Business logic separated from API routes
- **Custom Hooks** - React Query hooks for data fetching
- **Utility Functions** - Reusable helper functions
- **Component Composition** - Small, focused components

### Performance
- **React Query Caching** - Automatic request deduplication
- **Optimistic Updates** - Instant UI feedback
- **Lazy Loading** - Code splitting with Next.js
- **Database Indexes** - Optimized query performance

### Error Handling
- **API Level** - Comprehensive error responses
- **UI Level** - Toast notifications for user feedback
- **Validation** - Client and server-side validation
- **Graceful Degradation** - Fallback UI states

## 📝 Development Notes

### Key Design Patterns
1. **Repository Pattern** - EventService handles all database operations
2. **Provider Pattern** - QueryProvider wraps the app for React Query
3. **Form State Management** - Controlled components with validation
4. **Type-First Development** - Types defined before implementation

### Best Practices Implemented
- ✅ Consistent naming conventions
- ✅ Comprehensive comments and documentation
- ✅ Separation of concerns
- ✅ DRY principle
- ✅ Error boundaries
- ✅ Loading states
- ✅ Responsive design
- ✅ Accessibility considerations

## 🚢 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables (`DATABASE_URL`)
   - Deploy!

### Environment Variables
Make sure to set these in your deployment platform:
- `DATABASE_URL` - Your database connection string

## 🤔 Assumptions Made

1. **Database**: Assumed MySQL/PlanetScale for production reliability
2. **Authentication**: Not implemented as not specified (can be added)
3. **File Upload**: Used URL inputs for images (can integrate S3/Cloudinary)
4. **Timezones**: Using ISO 8601 format, display in user's local time
5. **Event Registration**: Basic capacity tracking (full registration system can be added)
6. **Permissions**: Single admin level (role-based access can be added)

## 🎯 Future Enhancements

- [ ] User authentication and authorization
- [ ] Event registration system with attendee management
- [ ] Email notifications
- [ ] Calendar integration (Google Calendar, iCal)
- [ ] Advanced analytics dashboard
- [ ] Event reminders
- [ ] Social sharing features
- [ ] Multi-language support
- [ ] Dark/Light mode toggle
- [ ] Export to PDF/Excel
- [ ] Stripe payment integration (optional bonus feature)
- [ ] Solana NFT integration (optional bonus feature)

## 📧 Contact

For questions or feedback, reach out via Discord: **himanshu09.dev**

## 📄 License

This project was created as part of a hiring task assessment.

---

**Built with ❤️ by Prajyot Tayde**

*Demonstrating clean code, engineering quality, and ownership mindset.*
