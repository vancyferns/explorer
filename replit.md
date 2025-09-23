# Overview

This repository contains multiple content management and web development projects, with a primary focus on Contentstack integration tools. The main components include:

1. **Smart Find & Replace Tool** - A content management utility for bulk text and link updates across Contentstack entries
2. **Contentstack Explorer** - A comprehensive content exploration and management interface
3. **Darpan** - A web application with Flask backend and React frontend
4. **React Workspace** - A basic React application with Leaflet map integration

The repository demonstrates modern web development patterns using React, Next.js, TypeScript, and headless CMS integration.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The applications use a modern React-based architecture with multiple frameworks:
- **Next.js 15+ with App Router** for the main applications (explorer and smartify)
- **React 19** for component-based UI development
- **TypeScript** for type safety and enhanced developer experience
- **Tailwind CSS** with shadcn/ui components for consistent styling
- **Vite** for fast development builds in the Darpan frontend

## Component Design System
Both main applications leverage shadcn/ui components built on Radix UI primitives, providing:
- Consistent design tokens through CSS custom properties
- Dark mode support with oklch color space
- Accessible UI components (buttons, cards, forms, dialogs, etc.)
- Responsive design patterns

## Backend Architecture
The backend follows a hybrid approach:
- **Next.js API Routes** for serverless functions and API endpoints
- **Flask** for the Darpan backend with Python-based services
- RESTful API design patterns for content operations
- Mock data implementation for development and testing

## Content Management Integration
Heavy integration with Contentstack CMS:
- **Contentstack Delivery SDK** for content fetching
- **Live Preview utilities** for real-time content editing
- Content type and entry management interfaces
- Bulk content operation capabilities (find & replace)
- Multi-region support (US, EU) with dynamic endpoint configuration

## State Management
Client-side state management using React hooks:
- useState for local component state
- useEffect for side effects and API calls
- Form state management without external libraries
- Loading and error state handling patterns

## Routing and Navigation
- **Next.js App Router** for file-based routing
- Consistent navigation patterns across applications
- Route definitions in centralized configuration files
- Dynamic route handling for content types and entries

# External Dependencies

## Content Management System
- **Contentstack** - Headless CMS for content storage and delivery
  - Delivery SDK for content fetching
  - Live Preview utilities for real-time editing
  - Management API integration for content operations
  - Multi-environment support (development, staging, production)

## UI and Styling Libraries
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Component library built on Radix UI
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon library for consistent iconography
- **class-variance-authority** - Variant-based component styling

## Development Tools
- **TypeScript** - Type system for JavaScript
- **ESLint** - Code linting and formatting
- **Autoprefixer** - CSS vendor prefixing
- **Next.js** - React framework with SSR/SSG capabilities

## Map Integration
- **Leaflet** - Interactive map library for geographic visualizations

## Analytics and Monitoring
- **Vercel Analytics** - Performance and usage tracking

## Backend Dependencies
- **Flask** - Python web framework for Darpan backend
- **Gunicorn** - WSGI HTTP server for Flask applications
- **PyMongo** - MongoDB driver for Python (configured but not actively used)

## Development and Build Tools
- **Vite** - Fast build tool for frontend development
- **React Scripts** - Create React App build toolchain
- **date-fns** - Date manipulation utilities
- **DOMPurify** - HTML sanitization for security