# Team API Integration Documentation

This document explains how the Team component integrates with the backend Team API using React Query and follows React/JavaScript best practices.

## Overview

The Team component has been updated to fetch data from a REST API instead of using static data. It includes proper error handling, loading states, caching mechanisms, and supports both paginated and non-paginated data fetching.

## Files Added/Modified

### 1. `src/hooks/useTeam.ts`

Custom React Query hooks for fetching team data:

- `useTeams(params?)` - Fetches all team members (with optional pagination)
- `useTeamMember(id)` - Fetches a single team member by ID
- `useTeamStats()` - Fetches team statistics

### 2. `src/lib/api-config.ts` (Updated)

Extended API configuration with Team endpoints:

- `TEAMS: '/team'`
- `TEAM_BY_ID: (id) => '/team/${id}'`
- `TEAM_STATS: '/team-stats'`

### 3. `src/lib/utils-api.ts` (Updated)

Added team-specific utility functions:

- `refreshTeams()` - Invalidate teams cache
- `refreshTeamMember()` - Invalidate single member cache
- `refreshTeamStats()` - Invalidate team stats cache

### 4. `src/components/Team.tsx` (Modified)

Updated to use API data with proper loading and error states

### 5. `src/components/TeamMember.tsx` (Modified)

Updated to work with Team API data structure and handle image URLs

### 6. `src/components/TeamAPIDemo.tsx` (New)

Comprehensive demo component showcasing all Team API features

## API Configuration

The Team API endpoints use the base URL: `http://127.0.0.1:8000/api/v1`

Available endpoints:

- `GET /team` - All team members (supports pagination)
- `GET /team/{id}` - Single team member
- `GET /team-stats` - Team statistics

## Data Structures

### Team Interface

```typescript
interface Team {
  id: number;
  name: string;
  position: string;
  location: string;
  image: string | null;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}
```

### Team Statistics Interface

```typescript
interface TeamStats {
  total_active: number;
  total_members: number;
  positions: Array<{
    position: string;
    count: number;
  }>;
  locations: Array<{
    location: string;
    count: number;
  }>;
}
```

## Features

### ✅ Multiple Fetch Options

- **All Members**: Fetch all team members at once
- **Pagination**: Fetch team members with pagination support
- **Single Member**: Fetch individual team member details
- **Statistics**: Fetch team analytics and statistics

### ✅ Advanced Loading States

- Skeleton animations for team grids
- Individual member loading states
- Statistics loading states

### ✅ Error Handling

- Network error detection
- HTTP status code handling
- User-friendly error messages with retry options
- Error boundaries for unexpected errors

### ✅ Image Handling

- Support for both `image` and `image_url` fields
- Automatic image URL construction
- Fallback avatars with initials for missing images
- Graceful handling of failed image loads

### ✅ Caching & Performance

- 5-minute cache duration
- Automatic background refetching
- Query invalidation utilities
- Optimized re-renders

### ✅ Responsive Design

- Mobile-friendly layouts maintained
- Flexible grid system
- Proper spacing and typography

## Usage Examples

### Basic Team Display

```tsx
import { useTeams } from "../hooks/useTeam";
import { TeamMember } from "../components/TeamMember";

const TeamDisplay = () => {
  const { data: teamData, isLoading, error } = useTeams();

  if (isLoading) return <div>Loading team...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="grid grid-cols-4 gap-4">
      {teamData?.teams.map((member) => (
        <TeamMember key={member.id} member={member} />
      ))}
    </div>
  );
};
```

### Paginated Team Display

```tsx
const PaginatedTeam = () => {
  const { data: teamData, isLoading } = useTeams({
    paginate: true,
    per_page: 8,
  });

  return (
    <div>
      <div className="grid grid-cols-4 gap-4">
        {teamData?.teams.map((member) => (
          <TeamMember key={member.id} member={member} />
        ))}
      </div>

      {teamData?.pagination && (
        <div className="mt-4">
          Page {teamData.pagination.current_page} of{" "}
          {teamData.pagination.last_page}
        </div>
      )}
    </div>
  );
};
```

### Team Statistics Display

```tsx
const TeamStatsDisplay = () => {
  const { data: stats, isLoading } = useTeamStats();

  if (isLoading) return <div>Loading stats...</div>;

  return (
    <div>
      <h3>Team Overview</h3>
      <p>Active Members: {stats?.total_active}</p>
      <p>Total Members: {stats?.total_members}</p>

      <h4>Positions:</h4>
      {stats?.positions.map((pos) => (
        <div key={pos.position}>
          {pos.position}: {pos.count}
        </div>
      ))}
    </div>
  );
};
```

### Single Team Member Details

```tsx
const MemberProfile = ({ memberId }: { memberId: number }) => {
  const { data: member, isLoading } = useTeamMember(memberId);

  if (isLoading) return <div>Loading member...</div>;

  return (
    <div>
      <h2>{member?.name}</h2>
      <p>{member?.position}</p>
      <p>{member?.location}</p>
      <p>Sort Order: {member?.sort_order}</p>
    </div>
  );
};
```

### Manual Data Refresh

```tsx
import { useQueryClient } from "@tanstack/react-query";
import { refreshTeams } from "../lib/utils-api";

const RefreshButton = () => {
  const queryClient = useQueryClient();

  const handleRefresh = () => {
    refreshTeams(queryClient);
  };

  return <button onClick={handleRefresh}>Refresh Team Data</button>;
};
```

## Error Handling Strategy

1. **Network Errors**: Automatic retry with exponential backoff
2. **HTTP Errors**: Status-specific error messages (404, 500, 503)
3. **API Errors**: Server-provided error messages displayed
4. **Image Errors**: Fallback to initials avatar
5. **Component Errors**: Error boundary catches unexpected errors

## Performance Optimizations

- **Caching**: 5-minute stale time reduces unnecessary requests
- **Background Updates**: Data refreshes automatically when stale
- **Retry Logic**: Exponential backoff for failed requests
- **Query Keys**: Proper cache keys for different parameter combinations
- **Image Optimization**: Lazy loading and error handling

## Testing

The integration includes comprehensive error handling and loading states. To test:

1. **Success State**: Start API server and load the component
2. **Loading State**: Observe skeleton animations during initial load
3. **Error State**: Stop API server to see error handling
4. **Pagination**: Use the TeamAPIDemo component to test pagination
5. **Single Member**: Click on members to test individual fetching

## Migration from Static Data

The old static data structure:

```typescript
// Old structure
{
  name: string;
  position: string;
  location: string;
  image: string;
}
```

Has been replaced with the API structure:

```typescript
// New API structure
{
  id: number;
  name: string;
  position: string;
  location: string;
  image: string | null;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}
```

## Best Practices Implemented

1. **Separation of Concerns**: API logic separated from UI components
2. **Error Boundaries**: Graceful error handling at component level
3. **TypeScript**: Full type safety with proper interfaces
4. **Caching Strategy**: Optimal balance between freshness and performance
5. **Loading States**: Smooth user experience with skeleton animations
6. **Accessibility**: Proper alt texts and semantic HTML
7. **Responsive Design**: Mobile-friendly layouts maintained
8. **Code Reusability**: Modular hooks and utility functions
9. **Performance**: Optimized queries and minimal re-renders
10. **Developer Experience**: Comprehensive logging and error messages
