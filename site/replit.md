# Сердце Адыгеи (Heart of Adygea)

## Overview
A Russian-language travel and tourism website showcasing destinations, routes, culture, hotels, galleries, and useful information about the Adygea region.

## Tech Stack
- **Framework**: Next.js 15.3.8 with Turbopack
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **AI Integration**: GenKit with Google GenAI
- **Backend Services**: Firebase

## Project Structure
```
src/
├── app/          # Next.js App Router pages
├── ai/           # GenKit AI integration
├── components/   # React components (shadcn/ui based)
├── hooks/        # Custom React hooks
└── lib/          # Utility functions and configurations
```

## Development
- **Dev Server**: `npm run dev` (runs on port 5000)
- **Build**: `npm run build`
- **Start Production**: `npm run start`
- **GenKit Dev**: `npm run genkit:dev`

## Environment Variables
The project uses `.env` for environment configuration. See `.env.local.example` for required variables.

## Recent Changes
- 2026-01-29: Configured for Replit environment
  - Updated Next.js to run on port 5000 with 0.0.0.0 host
  - Added allowedDevOrigins for Replit proxy compatibility
  - Set up deployment configuration
- 2026-01-29: Added Administrative functionality
  - Firebase Firestore & Storage integration
  - Admin panel at /admin with authentication
  - CRUD operations for tourism objects (places)
  - Image upload support
  - Integrated main logic module
