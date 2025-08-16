# Overview

Bhartiya Sena Seva is a web application that provides comprehensive information about official Indian Armed Forces welfare schemes and donation funds. The platform serves as an educational resource, creating awareness about legitimate government schemes while directing users to official portals for secure contributions. It focuses on transparency, authenticity, and supporting military personnel and their families through verified channels.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React Application**: Built with React 18 using TypeScript for type safety
- **Component Library**: Utilizes shadcn/ui components for consistent design system
- **Styling**: Tailwind CSS with custom theming supporting light/dark modes and Indian flag colors (saffron, navy, forest)
- **Navigation**: Client-side routing using wouter for lightweight navigation
- **State Management**: TanStack Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Node.js Server**: Express.js server with TypeScript
- **API Design**: RESTful API endpoints for scheme data retrieval
- **Data Storage**: In-memory storage implementation for development with interface for future database integration
- **Development Tools**: Hot module replacement and error overlay for development experience

## Data Layer
- **Schema Definition**: Shared TypeScript schemas using Drizzle ORM for type safety
- **Database Ready**: PostgreSQL configuration with Drizzle for future database integration
- **Validation**: Zod schemas for runtime type validation and data integrity

## Design System
- **Component Architecture**: Modular component structure with reusable UI components
- **Theming**: CSS custom properties for consistent color palette and spacing
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Typography**: Custom font stack with Lexend for readability

## Development Workflow
- **TypeScript**: Strict type checking across frontend, backend, and shared code
- **Hot Reload**: Development server with instant updates
- **Path Aliases**: Clean import paths using TypeScript path mapping
- **Asset Management**: Static asset handling for images and documents

# External Dependencies

## UI Framework
- **React Ecosystem**: React 18, React DOM for core functionality
- **Radix UI**: Comprehensive set of accessible UI primitives for components
- **Lucide React**: Icon library for consistent iconography

## Data Management
- **TanStack Query**: Server state management and caching solution
- **Drizzle ORM**: Type-safe database ORM with PostgreSQL support
- **Zod**: Runtime type validation and schema validation

## Styling and Design
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Class Variance Authority**: Dynamic class name generation for component variants
- **PostCSS**: CSS processing with autoprefixer

## Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Static type checking and enhanced developer experience
- **ESBuild**: Fast JavaScript bundler for production builds

## Database Integration
- **Neon Database**: Serverless PostgreSQL for cloud deployment
- **Drizzle Kit**: Database migration and schema management tools