# AMZ Salon Website

## Overview

AMZ Salon is a full-service hair salon website featuring a luxury-inspired design with elegant typography and sophisticated aesthetics. The application provides complete functionality for service browsing, online booking, customer reviews, stylist profiles, before/after transformations, and contact management - all with real database persistence.

## Recent Changes (October 2025)

### Phase 2 Features - Complete Interactive Platform
- **PostgreSQL Database Integration**: Full database setup with schemas for contacts, reviews, stylists, transformations, and appointments
- **Customer Review System**: Users can submit reviews with star ratings and photos; reviews require approval before displaying
- **Stylist Profiles**: Dedicated section showcasing three stylists (Mona, Sarah Johnson, Maria Garcia) with photos, bios, and specialties
- **Before/After Transformations**: Interactive slider component revealing transformation photos with clip-path reveal effect
- **Google Maps Integration**: Embedded map showing salon location in Contact section
- **Online Booking System**: Multi-step booking form with service selection, date/time picker, stylist preference, and customer details

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build Tools**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing (single page with hash navigation)

**UI Component System**
- Shadcn/ui component library using Radix UI primitives for accessible, unstyled components
- Tailwind CSS for utility-first styling with custom theme configuration
- Component variant system using class-variance-authority for consistent button and UI element styling
- Dialog components for review submission modal

**Design System**
- Luxury salon aesthetic inspired by Saloni template with serif/script font pairings (Playfair Display/Poppins)
- Cream/beige/rose gold color palette with customizable CSS variables
- Responsive grid layouts: mobile-first approach with breakpoints at 768px (md) and 1024px (lg)
- Decorative botanical elements (leaf separators) to enhance visual hierarchy
- Consistent spacing using Tailwind's spacing scale

**State Management**
- TanStack Query (React Query) v5 for server state management and API calls
- React Hook Form with Zod validation for form handling (contact, review, booking forms)
- Local component state using React hooks for UI interactions (carousel, slider, stepper)

**Component Architecture**
- Page-level: `/client/src/pages/Home.tsx` (single-page app)
- Salon components: `/client/src/components/salon/`
  - Navigation, Hero, About, Services, Pricing
  - Gallery, Transformations (before/after slider)
  - Stylists (profile cards)
  - Testimonials (carousel with database reviews)
  - ReviewForm (star rating, modal dialog)
  - Booking (multi-step wizard), BookingForm
  - Contact (with Google Maps), Footer
- UI primitives: `/client/src/components/ui/` (Shadcn components)

### Backend Architecture

**Server Framework**
- Express.js running on Node.js for HTTP server
- TypeScript for type safety across the entire stack
- Custom Vite integration for development with HMR support

**API Design - RESTful Endpoints**
- `POST /api/contact` - Submit contact form
- `GET /api/reviews` - Fetch approved reviews
- `POST /api/reviews` - Submit new review (pending approval)
- `GET /api/stylists` - Fetch active stylists
- `POST /api/stylists` - Create stylist profile
- `GET /api/transformations` - Fetch transformation photos
- `POST /api/transformations` - Create transformation entry
- `GET /api/appointments` - Fetch appointments
- `POST /api/appointments` - Book new appointment
- All endpoints use Zod schema validation
- Error handling with appropriate HTTP status codes (400 for validation, 500 for server errors)
- JSON request/response format

**Development vs Production**
- Development mode: Vite middleware for live reloading and source maps
- Production mode: Pre-built static assets served from `/dist/public`
- Request logging middleware for API endpoints

### Data Storage Solutions

**Database Implementation**
- PostgreSQL database (Neon-backed) with Drizzle ORM
- `DbStorage` class implementing full CRUD operations
- Database connection via `server/db.ts` using Neon serverless driver
- All data persisted to PostgreSQL with proper relationships

**Schema Design** (`shared/schema.ts`)
1. **Contacts Table**: firstName, lastName, phone, email, smsConsent, createdAt
2. **Reviews Table**: name, rating (1-5), comment, photoUrl, isApproved, createdAt
3. **Stylists Table**: name, photoUrl, bio, specialties (comma-separated), yearsExperience, isActive, createdAt
4. **Transformations Table**: title, description, beforePhotoUrl, afterPhotoUrl, createdAt
5. **Appointments Table**: customerName, customerEmail, customerPhone, stylistId (FK), serviceType, appointmentDate, status, notes, createdAt

**Database Operations**
- Migration: `npm run db:push` (Drizzle Kit)
- Seeding: `tsx server/seed.ts` (pre-populates stylists, transformations, approved reviews)
- Storage interface in `server/storage.ts` with type-safe methods for all CRUD operations

### External Dependencies

**Third-Party UI Libraries**
- Radix UI component primitives (@radix-ui/*) for accessible headless components
- Embla Carousel for image gallery navigation
- Lucide React for consistent iconography
- date-fns for date manipulation utilities

**Form & Validation**
- React Hook Form for performant form handling
- Zod for runtime schema validation with Drizzle integration
- @hookform/resolvers for Zod integration with React Hook Form
- zod-validation-error for user-friendly error messages

**Database & ORM**
- Drizzle ORM for type-safe database operations
- @neondatabase/serverless for PostgreSQL connection
- ws package for WebSocket support

**Build & Development Tools**
- Replit-specific plugins for runtime error handling and development banners
- ESBuild for server-side bundling
- PostCSS with Autoprefixer for CSS processing

**Styling**
- Tailwind CSS with tailwind-merge and clsx for className composition
- Custom fonts loaded from Google Fonts: Playfair Display (serif), Poppins (sans-serif)

**Image Assets**
- External images hosted on LeadConnector CDN for gallery, services, testimonials, and transformations
- Generated decorative assets (leaf separators) stored in `/attached_assets/generated_images`

## Key Features

### User-Facing Features
1. **Service Browsing**: Detailed cards for Hair, Threading, and Waxing services with pricing tables
2. **Photo Gallery**: 15+ images with lightbox functionality
3. **Before/After Transformations**: Interactive slider revealing transformation results
4. **Stylist Profiles**: Three stylist profiles with photos, bios, specialties, and experience
5. **Customer Reviews**: Carousel of approved testimonials with star ratings and photos
6. **Review Submission**: Users can submit reviews with ratings (pending admin approval)
7. **Online Booking**: 4-step wizard for appointment booking (service → date/stylist → info → confirm)
8. **Contact Form**: Name, phone, email, SMS consent with database persistence
9. **Google Maps**: Embedded map showing salon location (12518 Research Blvd, Austin, TX 78759)

### Navigation & UX
- Fixed navigation bar with smooth scroll to sections
- Mobile-responsive menu with hamburger toggle
- Sections: Home, About, Services, Pricing, Gallery, Stylists, Testimonials, Booking, Contact
- Hero CTA buttons scroll to Booking and Services sections
- All interactive elements have data-testid attributes for testing

### Admin Requirements (Future Enhancement)
- Review approval system needs admin UI (currently reviews insert with isApproved=false)
- Appointment management dashboard needed for viewing/managing bookings
- Stylist and transformation content management

## Running the Project

**Development**
```bash
npm run dev  # Starts Express + Vite development server on port 5000
```

**Database Operations**
```bash
npm run db:push  # Push schema changes to database
tsx server/seed.ts  # Seed initial data (stylists, transformations, reviews)
```

**Environment Variables**
- `DATABASE_URL` - PostgreSQL connection string (auto-provided by Replit)
- `SESSION_SECRET` - Session encryption key
- Database credentials: `PGHOST`, `PGPORT`, `PGUSER`, `PGPASSWORD`, `PGDATABASE`

## Project Structure

```
client/
  src/
    components/
      salon/       # All salon-specific components
      ui/          # Shadcn UI primitives
    pages/         # Home.tsx (main page)
    lib/           # Query client, utilities
server/
  db.ts            # Database connection
  storage.ts       # DbStorage implementation
  routes.ts        # API endpoints
  seed.ts          # Database seeding script
shared/
  schema.ts        # Drizzle schema + Zod validation schemas
```

## Technical Notes

- All forms use React Hook Form with Zod validation
- API requests handled by TanStack Query with automatic caching and invalidation
- Toast notifications for user feedback on form submissions
- Loading states shown during async operations
- Database seeding creates initial stylists, transformations, and approved reviews
- Review approval workflow requires admin interface (not yet implemented)
- Appointment booking stores data but lacks availability checking logic
