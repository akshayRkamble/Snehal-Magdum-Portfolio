# Overview

This is a modern full-stack web application built as a personal portfolio/resume website for Snehal Magdum, a Full-Stack Developer. The application showcases professional experience, skills, education, projects, and achievements through a clean, responsive interface. It follows a full-stack architecture with Express.js backend and React frontend, designed for scalability and maintainability.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built with React and TypeScript, utilizing modern development patterns:

- **Component Structure**: Uses a modular component architecture with reusable UI components built on shadcn/ui design system
- **Styling**: Implements Tailwind CSS with CSS variables for theming, supporting both light and dark modes
- **State Management**: Leverages TanStack Query for server state management and React hooks for local state
- **Routing**: Uses Wouter for lightweight client-side routing
- **Build System**: Vite for fast development and optimized production builds

## Backend Architecture
The backend follows a RESTful API design pattern:

- **Framework**: Express.js with TypeScript for type safety
- **Storage Layer**: Implements an abstraction layer with in-memory storage for development, designed to be easily replaceable with database implementations
- **Middleware**: Custom logging middleware for API request tracking and error handling
- **Development Setup**: Integrated with Vite for hot module replacement in development

## Data Storage Strategy
The application uses a flexible storage approach:

- **Schema Definition**: Centralized database schema using Drizzle ORM with PostgreSQL dialect
- **User Management**: Defines user entity with username/password authentication structure
- **Storage Interface**: Abstract storage interface (IStorage) allowing easy swapping between memory storage and database implementations
- **Migration Support**: Drizzle migrations configured for schema evolution

## Authentication & Authorization
Basic authentication structure is established:

- **User Schema**: User table with unique username constraints and password storage
- **Session Management**: Configured for connect-pg-simple session store (PostgreSQL-based sessions)
- **Security**: Designed for JWT-based authentication (referenced in project descriptions)

## UI/UX Design System
Comprehensive design system built on modern principles:

- **Design Tokens**: CSS custom properties for consistent theming
- **Component Library**: Complete set of accessible UI components from Radix UI primitives
- **Typography**: Multiple font families (Roboto, Material Icons) with responsive scaling
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts
- **Accessibility**: ARIA-compliant components with keyboard navigation support

## Development Environment
Optimized for developer experience:

- **Hot Reloading**: Vite dev server with HMR for rapid development
- **Type Safety**: Full TypeScript coverage across frontend, backend, and shared code
- **Code Organization**: Monorepo structure with shared types and schemas
- **Path Mapping**: Configured aliases for clean import statements
- **Error Handling**: Runtime error overlays and comprehensive error boundaries

# External Dependencies

## Core Framework Dependencies
- **React 18**: Frontend framework with modern hooks and concurrent features
- **Express.js**: Backend web framework for Node.js
- **TypeScript**: Type safety across the entire application stack
- **Vite**: Modern build tool and development server

## Database & ORM
- **Drizzle ORM**: Type-safe database toolkit with schema validation
- **Neon Database**: Serverless PostgreSQL (via @neondatabase/serverless)
- **Drizzle-Zod**: Schema validation integration

## UI & Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Accessible component primitives
- **shadcn/ui**: Pre-built component library
- **Lucide React**: Icon library
- **Class Variance Authority**: Utility for managing component variants

## State Management & Data Fetching
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form management with validation
- **Zod**: Runtime type validation and schema validation

## Development Tools
- **tsx**: TypeScript execution environment
- **esbuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing and optimization
- **Replit Integration**: Development environment optimization for Replit platform

## Authentication & Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **nanoid**: Unique ID generation for various entities

## Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx**: Utility for constructing className strings conditionally
- **cmdk**: Command palette component for enhanced user interaction