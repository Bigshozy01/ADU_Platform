# Nuance ADU Platform

## Overview

The Nuance ADU Platform is a comprehensive web application designed to help homeowners plan, finance, and build Accessory Dwelling Units (ADUs). The platform streamlines the entire ADU construction process by providing instant feasibility checks, transparent pricing quotes, builder matching, and integrated payment processing. Built with a focus on trust and transparency, it aims to transform the traditionally complex ADU development process into a simple, user-friendly digital experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management and API caching

**UI Component Library**
- shadcn/ui component system built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Custom color system supporting light/dark modes with HSL-based theming
- Inter font family for consistent typography across the application

**Design System**
- Reference-based design approach inspired by Airbnb, Stripe, Zillow, and Better.com
- Professional color palette with deep blue primary (#217 91% 25%), teal accent, and semantic colors for success/warning/error states
- Card-based layouts for browsing ADU plans and builder profiles
- Progressive disclosure pattern to manage complex zoning and financial information

**State Management Strategy**
- Server state via TanStack Query with infinite stale time (cache-first approach)
- Authentication state managed through Replit Auth integration
- Form state managed via React Hook Form with Zod validation
- No global client state management library (relies on React Query and component state)

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and routing
- TypeScript throughout the stack for type safety
- Session-based authentication using Replit's OpenID Connect provider
- connect-pg-simple for PostgreSQL-backed session storage

**API Design**
- RESTful API endpoints under `/api` namespace
- Authentication middleware protecting sensitive routes
- Structured error handling with appropriate HTTP status codes
- Request/response logging for API monitoring

**Database Layer**
- Drizzle ORM for type-safe database queries and schema management
- Neon serverless PostgreSQL as the database provider
- Schema-driven development with TypeScript types automatically derived from database schema
- Session storage table for authentication persistence

**Key Data Models**
- **Users**: Core user profiles supporting both homeowners and builders
- **ADU Plans**: Catalog of pre-designed ADU plans with pricing, square footage, and style information
- **Feasibility Checks**: Zoning and property analysis results
- **Quotes**: Itemized pricing breakdowns for ADU projects
- **Projects**: Active ADU construction projects tracking
- **Builders**: Verified contractor profiles with licensing and location data
- **Payments**: Stripe payment transaction records

**Authentication Flow**
- Replit Auth (OIDC) integration via Passport.js
- Session cookies with 7-day TTL stored in PostgreSQL
- User creation/update on successful authentication
- Protected route middleware checking session validity

### External Dependencies

**Payment Processing**
- Stripe integration for deposit collection and payment processing
- @stripe/stripe-js and @stripe/react-stripe-js for client-side checkout
- Server-side Stripe SDK for payment intent creation and webhook handling
- API version: 2025-09-30.clover

**Database & Infrastructure**
- Neon serverless PostgreSQL with WebSocket connections via @neondatabase/serverless
- Database connection pooling for efficient query execution
- Drizzle Kit for schema migrations and database push operations

**Authentication Provider**
- Replit OpenID Connect (OIDC) for user authentication
- openid-client for OIDC protocol implementation
- Passport.js strategy for Express integration
- Session management via express-session with PostgreSQL store

**Development Tools**
- Replit-specific plugins for enhanced development experience:
  - @replit/vite-plugin-runtime-error-modal for error overlays
  - @replit/vite-plugin-cartographer for code navigation
  - @replit/vite-plugin-dev-banner for development indicators

**Key Third-Party Libraries**
- React Hook Form with Zod resolvers for form validation
- date-fns for date manipulation and formatting
- Lucide React for icon components
- class-variance-authority and clsx for conditional styling
- memoizee for function result caching

**Environment Variables Required**
- `DATABASE_URL`: PostgreSQL connection string
- `STRIPE_SECRET_KEY`: Stripe API secret key
- `SESSION_SECRET`: Express session encryption secret
- `REPL_ID`: Replit deployment identifier
- `ISSUER_URL`: OIDC provider URL (defaults to https://replit.com/oidc)
- `REPLIT_DOMAINS`: Allowed domains for OIDC callback