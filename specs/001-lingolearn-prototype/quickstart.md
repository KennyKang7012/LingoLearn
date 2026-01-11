# Quickstart: LingoLearn Prototype

## Prerequisites

- Node.js 18+
- npm or pnpm

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Architecture Overview

The app is a standard client-side React application (Vite).

- **Entry**: `src/main.tsx` - Mounts App and Providers (Chakra)
- **Routing**: Client-side routing (if needed, or simple conditional rendering for prototype tabs)
- **Data**: All data is mocked in `src/data/mock.ts` and hydrated into Zustand stores on boot.

## Key Commands

- `npm run dev`: Start local server
- `npm run test`: Run Vitest suite
- `npm run lint`: Check code quality
