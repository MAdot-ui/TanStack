# 05 API Routes - House Rental Application

This example demonstrates a full-stack house rental application built with TanStack Start (frontend) and Hono (API server).

## Architecture

- **Frontend**: TanStack Start with React, Vite, and TypeScript
- **API Server**: Hono-based REST API server running on port 3001
- **Features**: House listing, search, booking, and detail views

## Project Structure

```
├── api-server/          # Hono API server
│   ├── src/
│   │   ├── index.ts     # API server entry point
│   │   └── mock-data.ts # Mock house data
│   └── public/          # Static files (images)
├── src/                 # Frontend application
│   ├── pods/           # Feature modules (house-list, house)
│   ├── routes/         # TanStack Router routes
│   └── core/           # Core utilities and constants
└── public/             # Frontend static assets
```

## Prerequisites

- Node.js (v18 or higher)
- npm

## Installation

Install dependencies for both frontend and API server:

```bash
npm install
cd api-server && npm install && cd ..
```

## Running the Application

### Development Mode (Recommended)

Run both frontend and API server concurrently:

```bash
npm run dev
```

This will start:
- Frontend dev server on `http://localhost:5173`
- API server on `http://localhost:3001`

### Run Separately

**Frontend only:**
```bash
npm start
```

**API server only:**
```bash
npm run api
```

## Environment Variables

Create a `.env.local` file in the root directory (optional):

```env
BASE_API_URL=http://localhost:3001
PUBLIC_BASE_PICTURES_URL=http://localhost:3001
```

**Note**: The application will automatically use `http://localhost:3001` if these variables are not set or incorrectly configured.

## API Endpoints

The Hono API server provides the following endpoints:

- `GET /api/houses` - Get all houses
- `GET /api/houses/:id` - Get house by ID
- `PATCH /api/houses/:id` - Update house (e.g., booking status)
- `GET /images/*` - Serve static images

## Features

### House Listing
- Grid layout with responsive design (1/2/3 columns)
- Availability indicators (green checkmark for available, red cross for booked)
- Optimized images with lazy loading

### House Details
- Three-column layout:
  - **Column 1**: House name and photo
  - **Column 2**: Description and house information
  - **Column 3**: Amenities, reviews, and booking button
- Booking/cancellation functionality
- Average rating calculation

### Search
- Real-time search after typing 3+ characters
- Searches by house name and city
- Case-insensitive matching

### Image Optimization
- Lazy loading for list page images
- Eager loading for detail page images
- Async decoding for better performance
- Optional image compression script

## Image Optimization (Optional)

To compress images and reduce file sizes:

1. Install sharp:
```bash
npm install --save-dev sharp
```

2. Run the optimization script:
```bash
npm run optimize-images
```

This will compress images in both `public/` and `api-server/public/` folders, typically reducing file sizes by 30-50% without noticeable quality loss.

## Technologies Used

### Frontend
- **TanStack Start** - Full-stack React framework
- **TanStack Router** - Type-safe routing
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS Modules** - Scoped styling
- **Roboto Font** - Typography

### Backend
- **Hono** - Fast, lightweight web framework
- **@hono/node-server** - Node.js adapter for Hono
- **TypeScript** - Type safety

## Key Implementation Details

### API Integration
- Frontend uses `createServerFn` from TanStack Start for API calls
- API URLs are configured via environment variables
- Automatic fallback to default API server URL

### State Management
- Router-based state management with TanStack Router
- Server-side data fetching with loaders
- Optimistic updates with router invalidation

### Image Handling
- Images served from API server's public folder
- CORS enabled for image requests
- Proper width/height attributes to prevent layout shift

## Development

### Code Structure
- **Pods**: Feature-based modules (house-list, house)
- **Routes**: File-based routing with TanStack Router
- **API**: Centralized API calls in pod-specific `api/` folders
- **Mappers**: Data transformation between API and view models

### Styling
- CSS Modules for component-scoped styles
- Responsive design with media queries
- Material Design-inspired components

## Browser Support

Modern browsers with ES6+ support:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

MIT

---

# About Basefactor + Lemoncode

We are an innovating team of Javascript experts, passionate about turning your ideas into robust products.

[Basefactor, consultancy by Lemoncode](http://www.basefactor.com) provides consultancy and coaching services.

[Lemoncode](http://lemoncode.net/services/en/#en-home) provides training services.

For the LATAM/Spanish audience we are running an Online Front End Master degree, more info: http://lemoncode.net/master-frontend
