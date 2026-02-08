# API Integration for Principles Component

This document explains how the Principles component integrates with the backend API using React Query and follows React/JavaScript best practices.

## Overview

The Principles component has been updated to fetch data from a REST API instead of using static data. It includes proper error handling, loading states, and caching mechanisms.

## Files Added/Modified

### 1. `src/hooks/usePrinciples.ts`

Custom React Query hooks for fetching principles data:

- `usePrinciples()` - Fetches all principles
- `usePrinciple(id)` - Fetches a single principle by ID

### 2. `src/lib/api-config.ts`

Centralized API configuration:

- Base URL and endpoint definitions
- Error handling utilities
- Retry and caching configurations

### 3. `src/lib/utils-api.ts`

API utility functions:

- Query invalidation helpers
- Error formatting
- Development logging

### 4. `src/components/ErrorBoundary.tsx`

React Error Boundary for graceful error handling

### 5. `src/components/Principles.tsx` (Modified)

Updated to use API data with proper loading and error states

## API Configuration

The API base URL is configured to: `http://127.0.0.1:8000/api/v1`

To change this, update the `BASE_URL` in `src/lib/api-config.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: "http://your-api-domain.com/api/v1",
  // ... rest of config
};
```

## Features

### ✅ Loading States

- Shows skeleton loading animation while fetching data
- Maintains layout structure during loading

### ✅ Error Handling

- Network error detection
- HTTP status code handling (404, 500, 503)
- User-friendly error messages
- Retry functionality

### ✅ Caching

- 5-minute cache duration for better performance
- Automatic background refetching
- Query invalidation utilities

### ✅ Data Sorting

- Principles are automatically sorted by `sort_order` field

### ✅ Image Handling

- Supports both relative and absolute image URLs
- Graceful handling of missing images
- Error handling for failed image loads

### ✅ Development Tools

- API call logging in development mode
- Error boundary for unexpected errors
- TypeScript interfaces for type safety

## Usage Examples

### Basic Usage

```tsx
import { usePrinciples } from "../hooks/usePrinciples";

const MyComponent = () => {
  const { data: principles, isLoading, error } = usePrinciples();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      {principles?.map((principle) => (
        <div key={principle.id}>{principle.title}</div>
      ))}
    </div>
  );
};
```

### Single Principle

```tsx
import { usePrinciple } from "../hooks/usePrinciples";

const PrincipleDetail = ({ id }: { id: number }) => {
  const { data: principle, isLoading, error } = usePrinciple(id);

  // ... handle loading and error states

  return <div>{principle?.title}</div>;
};
```

### Manual Refresh

```tsx
import { useQueryClient } from "@tanstack/react-query";
import { refreshPrinciples } from "../lib/utils-api";

const MyComponent = () => {
  const queryClient = useQueryClient();

  const handleRefresh = () => {
    refreshPrinciples(queryClient);
  };

  return <button onClick={handleRefresh}>Refresh</button>;
};
```

## Error Handling Strategy

1. **Network Errors**: Detected and shown with retry options
2. **HTTP Errors**: Status-specific error messages
3. **API Errors**: Server-provided error messages displayed
4. **Unexpected Errors**: Caught by Error Boundary
5. **Image Errors**: Hidden gracefully if images fail to load

## Performance Optimizations

- **Caching**: 5-minute stale time reduces unnecessary requests
- **Background Updates**: Data refreshes automatically when stale
- **Retry Logic**: Exponential backoff for failed requests
- **Error Boundaries**: Prevent component crashes

## TypeScript Support

Full TypeScript support with proper interfaces:

```typescript
interface Principle {
  id: number;
  title: string;
  description: string;
  image: string | null;
  icon: string | null;
  sort_order: number;
}
```

## Testing the Integration

1. Start your backend API server on `http://127.0.0.1:8000`
2. Ensure the `/api/v1/principles` endpoint is available
3. Run the React development server
4. Navigate to the page with the Principles component
5. Check browser console for API call logs (in development mode)

## Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure your backend allows requests from your frontend domain
2. **Network Errors**: Check if the API server is running
3. **404 Errors**: Verify the API endpoint URL is correct
4. **Data Not Displaying**: Check browser console for errors

### Debug Mode

In development, API calls are logged to the console with the 🌐 prefix. Look for these logs to verify API requests are being made.

## Best Practices Followed

1. **Separation of Concerns**: API logic separated from UI components
2. **Error Boundaries**: Graceful error handling
3. **TypeScript**: Full type safety
4. **Caching Strategy**: Optimal balance between freshness and performance
5. **Loading States**: Smooth user experience
6. **Accessibility**: Proper alt texts and semantic HTML
7. **Responsive Design**: Mobile-friendly layout maintained
8. **Code Reusability**: Modular hooks and utilities
