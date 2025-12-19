# Product Catalog Web App

A modern, responsive web application for browsing and filtering products with favourites functionality. Built with React, TypeScript, and Tailwind CSS.

## Features

### Core Functionality
- **Data Fetching**: Simulated API call with loading state (1s delay)
- **Search**: Real-time search by product name (debounced, case-insensitive, partial matches)
- **Category Filter**: Filter products by category (All, Home, Outdoors, Sports, Electronics)
- **Sorting**: Sort by Price or Rating in ascending/descending order
- **Favourites**: Toggle favourite status with localStorage persistence
- **Show Favourites Only**: Filter to display only favourited items
- **Loading State**: Animated spinner during data fetch
- **Empty States**: Friendly messages for no results, no favourites, or errors
- **Accessibility**: Full keyboard navigation and ARIA labels

### Bonus Features
- **Debounced Search**: 300ms delay for optimized performance
- **Client-side Pagination**: 8 items per page with smart page controls
- **Unit Tests**: Comprehensive tests for utilities and components (18 tests)
- **Responsive Design**: Mobile-first design with 1-4 column grid layout

## Tech Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Testing**: Vitest + React Testing Library
- **State Management**: React Hooks (no external libraries)

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Run Tests
```bash
# Watch mode (interactive)
npm test

# Single run (CI/CD)
npm run test:run

# UI mode (visual)
npm run test:ui
```

### Lint Code
```bash
npm run lint
```

## Project Structure

```
bullshark-test/
├── public/
│   └── items.json              # Mock product data
├── src/
│   ├── components/             # React components
│   │   ├── __tests__/          # Component tests
│   │   │   └── SearchBar.test.tsx
│   │   ├── CategoryFilter.tsx
│   │   ├── EmptyState.tsx
│   │   ├── ItemCard.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── Pagination.tsx
│   │   ├── SearchBar.tsx
│   │   └── SortControls.tsx
│   ├── hooks/                  # Custom React hooks
│   │   ├── useDebounce.ts
│   │   ├── useFavourites.ts
│   │   └── useItems.ts
│   ├── types/                  # TypeScript types
│   │   └── item.ts
│   ├── utils/                  # Utility functions
│   │   ├── __tests__/          # Utility tests
│   │   │   └── filters.test.ts
│   │   ├── api.ts
│   │   ├── filters.ts
│   │   └── localStorage.ts
│   ├── test/                   # Test setup
│   │   └── setup.ts
│   ├── App.tsx                 # Main app component
│   ├── main.tsx                # App entry point
│   └── index.css               # Global styles
├── vitest.config.ts            # Vitest configuration
├── package.json
└── README.md
```

## Key Implementation Details

### Custom Hooks
- **`useItems`**: Fetches product data with loading/error states
- **`useFavourites`**: Manages favourite items with localStorage persistence
- **`useDebounce`**: Debounces search input for performance optimization

### Utility Functions
- **`filterBySearch`**: Case-insensitive partial name matching
- **`filterByCategory`**: Category-based filtering
- **`filterByFavourites`**: Filter to show only favourited items
- **`sortItems`**: Sort by price or rating (ascending/descending)
- **`getUniqueCategories`**: Extract unique categories from items

### Components
- **`ItemCard`**: Displays product with name, category, price, rating, and favourite toggle
- **`SearchBar`**: Search input with clear button
- **`CategoryFilter`**: Dropdown for category selection
- **`SortControls`**: Buttons for price/rating sorting with direction indicators
- **`Pagination`**: Smart pagination with ellipsis for many pages
- **`LoadingSpinner`**: Animated loading indicator
- **`EmptyState`**: Contextual empty state messages

## Requirements Checklist

### Functional Requirements
- Fetch data from local JSON with simulated API delay
- Display name, category, price, rating, and favourite toggle
- Search by name (case-insensitive, partial matches)
- Filter by category via dropdown
- Sort by price and rating (ascending & descending)
- Toggle favourite state with localStorage persistence
- "Show favourites only" toggle
- Loading state with spinner
- Empty state with friendly messages

### Non-Functional Requirements
- Clean, modular code structure
- Custom hooks for state management
- No external global state libraries
- Basic accessibility (ARIA labels, keyboard support)
- Minimal UI libraries (Tailwind CSS only)

### Bonus Features Implemented
- Debounced search (300ms)
- Client-side pagination (8 items per page)
- Unit tests with Vitest + React Testing Library (18 tests)

## Testing

The project includes comprehensive unit tests:

- **Filter Utilities** (10 tests): Search, category filter, favourites filter, sorting, unique categories
- **SearchBar Component** (8 tests): Rendering, user interactions, clear functionality, accessibility

Run tests with:
```bash
npm test
```

All tests are passing

## Design Decisions

### Architecture
- **Component-based**: Modular, reusable components
- **Custom hooks**: Encapsulated business logic
- **Utility functions**: Pure functions for filtering/sorting
- **TypeScript**: Type safety throughout the application

### Performance
- **Debounced search**: Reduces unnecessary re-renders
- **useMemo**: Optimized filtering and sorting calculations
- **Pagination**: Limits rendered items for better performance

### User Experience
- **Responsive design**: Works on mobile, tablet, and desktop
- **Visual feedback**: Hover effects, active states, transitions
- **Empty states**: Helpful messages guide users
- **Accessibility**: ARIA labels, keyboard navigation, focus states

## Future Enhancements

- Add product images
- Implement price range slider
- Add more filter options (e.g., rating threshold)
- Export favourites list
- Dark mode support
- Integration with real API

## Assumptions Made

1. **Mock Data**: Using local JSON file instead of real API
2. **No Authentication**: Favourites stored in localStorage per browser
3. **Simple Validation**: Assumes data structure is always correct
4. **Browser Support**: Modern browsers with localStorage support
5. **Single Currency**: All prices in USD

## Development Notes

- Built following React best practices
- TypeScript for type safety
- Tailwind CSS for rapid styling
- Component-driven development
- Test-driven approach for critical features
- Git commits follow conventional commit format

## License

This project was created as part of a technical assessment for Bullshark.
