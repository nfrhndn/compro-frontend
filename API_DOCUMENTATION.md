# API Documentation for React Frontend Integration

## Base URL

```
http://your-domain.com/api/v1
```

## Principles API

### Overview

The Principles API provides endpoints to retrieve company principles/values data for frontend consumption. All endpoints return active principles only and are publicly accessible without authentication.

### Data Structure

#### Principle Object

```typescript
interface Principle {
    id: number;
    title: string;
    description: string;
    image: string | null; // URL to uploaded image
    icon: string | null; // SVG icon code
    sort_order: number; // For ordering principles
}
```

#### API Response Structure

```typescript
interface ApiResponse<T> {
    success: boolean;
    data: T;
    message: string;
}
```

---

## Endpoints

### 1. Get All Principles

**GET** `/principles`

Retrieves all active principles ordered by `sort_order`.

#### Request

```javascript
fetch("/api/v1/principles");
```

#### Response

```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "title": "Innovation",
            "description": "We embrace creativity and forward-thinking solutions.",
            "image": "/storage/principles/innovation.jpg",
            "icon": "<svg>...</svg>",
            "sort_order": 1
        },
        {
            "id": 2,
            "title": "Integrity",
            "description": "We maintain the highest ethical standards.",
            "image": null,
            "icon": "<svg>...</svg>",
            "sort_order": 2
        }
    ],
    "message": "Principles retrieved successfully"
}
```

### 2. Get Single Principle

**GET** `/principles/{id}`

Retrieves a specific principle by ID (only if active).

#### Request

```javascript
fetch("/api/v1/principles/1");
```

#### Response (Success)

```json
{
    "success": true,
    "data": {
        "id": 1,
        "title": "Innovation",
        "description": "We embrace creativity and forward-thinking solutions.",
        "image": "/storage/principles/innovation.jpg",
        "icon": "<svg>...</svg>",
        "sort_order": 1
    },
    "message": "Principle retrieved successfully"
}
```

#### Response (Not Found)

```json
{
    "success": false,
    "message": "Principle not found"
}
```

---

## React Integration Examples

### 1. Custom Hook for Principles API

```typescript
// hooks/usePrinciples.ts
import { useState, useEffect } from "react";

interface Principle {
    id: number;
    title: string;
    description: string;
    image: string | null;
    icon: string | null;
    sort_order: number;
}

interface ApiResponse<T> {
    success: boolean;
    data: T;
    message: string;
}

export const usePrinciples = () => {
    const [principles, setPrinciples] = useState<Principle[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPrinciples = async () => {
            try {
                setLoading(true);
                const response = await fetch("/api/v1/principles");

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const result: ApiResponse<Principle[]> = await response.json();

                if (result.success) {
                    setPrinciples(result.data);
                } else {
                    throw new Error(result.message);
                }
            } catch (err) {
                setError(
                    err instanceof Error ? err.message : "An error occurred"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPrinciples();
    }, []);

    return { principles, loading, error };
};

export const usePrinciple = (id: number) => {
    const [principle, setPrinciple] = useState<Principle | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPrinciple = async () => {
            try {
                setLoading(true);
                const response = await fetch(`/api/v1/principles/${id}`);

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const result: ApiResponse<Principle> = await response.json();

                if (result.success) {
                    setPrinciple(result.data);
                } else {
                    throw new Error(result.message);
                }
            } catch (err) {
                setError(
                    err instanceof Error ? err.message : "An error occurred"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPrinciple();
    }, [id]);

    return { principle, loading, error };
};
```

### 2. API Service Class

```typescript
// services/apiService.ts
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "/api/v1";

class ApiService {
    private async request<T>(endpoint: string): Promise<T> {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message);
        }

        return result.data;
    }

    async getPrinciples(): Promise<Principle[]> {
        return this.request<Principle[]>("/principles");
    }

    async getPrinciple(id: number): Promise<Principle> {
        return this.request<Principle>(`/principles/${id}`);
    }
}

export const apiService = new ApiService();
```

### 3. React Component Examples

#### Principles List Component

```tsx
// components/PrinciplesList.tsx
import React from "react";
import { usePrinciples } from "../hooks/usePrinciples";

const PrinciplesList: React.FC = () => {
    const { principles, loading, error } = usePrinciples();

    if (loading) {
        return <div className="loading">Loading principles...</div>;
    }

    if (error) {
        return <div className="error">Error: {error}</div>;
    }

    return (
        <div className="principles-grid">
            {principles.map((principle) => (
                <div key={principle.id} className="principle-card">
                    {principle.image && (
                        <img
                            src={principle.image}
                            alt={principle.title}
                            className="principle-image"
                        />
                    )}

                    {principle.icon && (
                        <div
                            className="principle-icon"
                            dangerouslySetInnerHTML={{ __html: principle.icon }}
                        />
                    )}

                    <h3>{principle.title}</h3>
                    <p>{principle.description}</p>
                </div>
            ))}
        </div>
    );
};

export default PrinciplesList;
```

#### Single Principle Component

```tsx
// components/PrincipleDetail.tsx
import React from "react";
import { usePrinciple } from "../hooks/usePrinciples";

interface Props {
    id: number;
}

const PrincipleDetail: React.FC<Props> = ({ id }) => {
    const { principle, loading, error } = usePrinciple(id);

    if (loading) {
        return <div className="loading">Loading principle...</div>;
    }

    if (error) {
        return <div className="error">Error: {error}</div>;
    }

    if (!principle) {
        return <div className="not-found">Principle not found</div>;
    }

    return (
        <div className="principle-detail">
            {principle.image && (
                <img
                    src={principle.image}
                    alt={principle.title}
                    className="principle-detail-image"
                />
            )}

            <div className="principle-content">
                {principle.icon && (
                    <div
                        className="principle-icon-large"
                        dangerouslySetInnerHTML={{ __html: principle.icon }}
                    />
                )}

                <h1>{principle.title}</h1>
                <p className="principle-description">{principle.description}</p>
            </div>
        </div>
    );
};

export default PrincipleDetail;
```

### 4. With React Query (Recommended)

```typescript
// hooks/usePrinciplesQuery.ts
import { useQuery } from "@tanstack/react-query";
import { apiService } from "../services/apiService";

export const usePrinciplesQuery = () => {
    return useQuery({
        queryKey: ["principles"],
        queryFn: () => apiService.getPrinciples(),
        staleTime: 5 * 60 * 1000, // 5 minutes
        cacheTime: 10 * 60 * 1000, // 10 minutes
    });
};

export const usePrincipleQuery = (id: number) => {
    return useQuery({
        queryKey: ["principle", id],
        queryFn: () => apiService.getPrinciple(id),
        enabled: !!id,
        staleTime: 5 * 60 * 1000,
        cacheTime: 10 * 60 * 1000,
    });
};
```

```tsx
// components/PrinciplesWithQuery.tsx
import React from "react";
import { usePrinciplesQuery } from "../hooks/usePrinciplesQuery";

const PrinciplesWithQuery: React.FC = () => {
    const { data: principles, isLoading, error } = usePrinciplesQuery();

    if (isLoading) {
        return <div className="loading">Loading principles...</div>;
    }

    if (error) {
        return <div className="error">Error loading principles</div>;
    }

    return (
        <div className="principles-grid">
            {principles?.map((principle) => (
                <div key={principle.id} className="principle-card">
                    {/* Component content */}
                </div>
            ))}
        </div>
    );
};
```

---

## Environment Configuration

### .env file

```env
REACT_APP_API_BASE_URL=http://localhost:8000/api/v1
```

### For production

```env
REACT_APP_API_BASE_URL=https://your-domain.com/api/v1
```

---

## Error Handling

### Common HTTP Status Codes

-   `200` - Success
-   `404` - Principle not found (for single principle endpoint)
-   `500` - Server error

### Error Response Format

```json
{
    "success": false,
    "message": "Error description"
}
```

---

## Best Practices

1. **Caching**: Use React Query or SWR for efficient data caching
2. **Error Boundaries**: Implement error boundaries for better error handling
3. **Loading States**: Always provide loading indicators
4. **Type Safety**: Use TypeScript interfaces for better development experience
5. **Environment Variables**: Use environment variables for API URLs
6. **Image Handling**: Always check if image exists before rendering
7. **SVG Security**: Be cautious with `dangerouslySetInnerHTML` for SVG icons

---

## CORS Configuration

If you encounter CORS issues, ensure your Laravel backend is configured properly:

```php
// config/cors.php
'paths' => ['api/*'],
'allowed_origins' => ['http://localhost:3000', 'https://your-frontend-domain.com'],
```

---

## Testing API Endpoints

### Using curl

```bash
# Get all principles
curl -X GET "http://localhost:8000/api/v1/principles" \
  -H "Accept: application/json"

# Get single principle
curl -X GET "http://localhost:8000/api/v1/principles/1" \
  -H "Accept: application/json"
```

### Using JavaScript (Browser Console)

```javascript
// Test in browser console
fetch("/api/v1/principles")
    .then((response) => response.json())
    .then((data) => console.log(data));
```

---

## Team API

### Overview
The Team API provides endpoints to retrieve team member data for frontend consumption. All endpoints return active team members only and are publicly accessible without authentication.

### Data Structure

#### Team Object
```typescript
interface Team {
  id: number;
  name: string;
  position: string;
  location: string;
  image: string | null;      // Stored image path
  image_url: string | null;  // Full URL to image
  sort_order: number;        // For ordering team members
  is_active: boolean;
  created_at: string;
  updated_at: string;
}
```

#### Pagination Object
```typescript
interface Pagination {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  has_more_pages: boolean;
}
```

#### Team Statistics Object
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

---

## Team Endpoints

### 1. Get All Team Members
**GET** `/team`

Retrieves all active team members ordered by `sort_order`.

#### Query Parameters
- `paginate` (optional): Set to `true` to enable pagination, `false` or omit for all results
- `per_page` (optional): Number of items per page (max 50, default 10) - only when paginated

#### Request (All Results)
```javascript
fetch('/api/v1/team')
```

#### Response (All Results)
```json
{
  "success": true,
  "data": {
    "teams": [
      {
        "id": 1,
        "name": "John Doe",
        "position": "CEO",
        "location": "New York",
        "image": "team/john-doe.jpg",
        "image_url": "https://your-domain.com/storage/team/john-doe.jpg",
        "sort_order": 1,
        "is_active": true,
        "created_at": "2025-06-11T10:00:00.000000Z",
        "updated_at": "2025-06-11T10:00:00.000000Z"
      },
      {
        "id": 2,
        "name": "Jane Smith",
        "position": "CTO",
        "location": "San Francisco",
        "image": null,
        "image_url": null,
        "sort_order": 2,
        "is_active": true,
        "created_at": "2025-06-11T10:00:00.000000Z",
        "updated_at": "2025-06-11T10:00:00.000000Z"
      }
    ],
    "total_count": 2
  },
  "message": "Team members retrieved successfully"
}
```

#### Request (Paginated)
```javascript
fetch('/api/v1/team?paginate=true&per_page=5')
```

#### Response (Paginated)
```json
{
  "success": true,
  "data": {
    "teams": [
      {
        "id": 1,
        "name": "John Doe",
        "position": "CEO",
        "location": "New York",
        "image": "team/john-doe.jpg",
        "image_url": "https://your-domain.com/storage/team/john-doe.jpg",
        "sort_order": 1,
        "is_active": true,
        "created_at": "2025-06-11T10:00:00.000000Z",
        "updated_at": "2025-06-11T10:00:00.000000Z"
      }
    ],
    "pagination": {
      "current_page": 1,
      "last_page": 3,
      "per_page": 5,
      "total": 15,
      "has_more_pages": true
    }
  },
  "message": "Team members retrieved successfully"
}
```

### 2. Get Single Team Member
**GET** `/team/{id}`

Retrieves a specific team member by ID (only if active).

#### Request
```javascript
fetch('/api/v1/team/1')
```

#### Response (Success)
```json
{
  "success": true,
  "data": {
    "team": {
      "id": 1,
      "name": "John Doe",
      "position": "CEO",
      "location": "New York",
      "image": "team/john-doe.jpg",
      "image_url": "https://your-domain.com/storage/team/john-doe.jpg",
      "sort_order": 1,
      "is_active": true,
      "created_at": "2025-06-11T10:00:00.000000Z",
      "updated_at": "2025-06-11T10:00:00.000000Z"
    }
  },
  "message": "Team member retrieved successfully"
}
```

#### Response (Not Found)
```json
{
  "success": false,
  "message": "Team member not found or not available"
}
```

### 3. Get Team Statistics
**GET** `/team-stats`

Retrieves statistics about the team including position and location distribution.

#### Request
```javascript
fetch('/api/v1/team-stats')
```

#### Response
```json
{
  "success": true,
  "data": {
    "total_active": 15,
    "total_members": 20,
    "positions": [
      {
        "position": "Developer",
        "count": 8
      },
      {
        "position": "Designer",
        "count": 3
      },
      {
        "position": "Manager",
        "count": 2
      }
    ],
    "locations": [
      {
        "location": "New York",
        "count": 6
      },
      {
        "location": "San Francisco",
        "count": 4
      },
      {
        "location": "Remote",
        "count": 5
      }
    ]
  },
  "message": "Team statistics retrieved successfully"
}
```

---

## React Integration Examples for Team API

### 1. Custom Hooks for Team API

```typescript
// hooks/useTeam.ts
import { useState, useEffect } from 'react';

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

interface Pagination {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  has_more_pages: boolean;
}

interface TeamStats {
  total_active: number;
  total_members: number;
  positions: Array<{ position: string; count: number }>;
  locations: Array<{ location: string; count: number }>;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

interface TeamListData {
  teams: Team[];
  total_count?: number;
  pagination?: Pagination;
}

export const useTeam = (paginate = false, perPage = 10) => {
  const [teamData, setTeamData] = useState<TeamListData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        setLoading(true);
        
        const params = new URLSearchParams();
        if (paginate) {
          params.append('paginate', 'true');
          params.append('per_page', perPage.toString());
        }
        
        const queryString = params.toString();
        const url = `/api/v1/team${queryString ? `?${queryString}` : ''}`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result: ApiResponse<TeamListData> = await response.json();
        
        if (result.success) {
          setTeamData(result.data);
        } else {
          throw new Error(result.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, [paginate, perPage]);

  return { teamData, loading, error };
};

export const useTeamMember = (id: number) => {
  const [teamMember, setTeamMember] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTeamMember = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/v1/team/${id}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result: ApiResponse<{ team: Team }> = await response.json();
        
        if (result.success) {
          setTeamMember(result.data.team);
        } else {
          throw new Error(result.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchTeamMember();
  }, [id]);

  return { teamMember, loading, error };
};

export const useTeamStats = () => {
  const [stats, setStats] = useState<TeamStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/v1/team-stats');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result: ApiResponse<TeamStats> = await response.json();
        
        if (result.success) {
          setStats(result.data);
        } else {
          throw new Error(result.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return { stats, loading, error };
};
```

### 2. Enhanced API Service Class

```typescript
// services/apiService.ts (Enhanced version)
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || '/api/v1';

interface TeamQueryParams {
  paginate?: boolean;
  perPage?: number;
}

class ApiService {
  private async request<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    
    if (!result.success) {
      throw new Error(result.message);
    }

    return result.data;
  }

  // Principles API
  async getPrinciples(): Promise<Principle[]> {
    return this.request<Principle[]>('/principles');
  }

  async getPrinciple(id: number): Promise<Principle> {
    return this.request<Principle>(`/principles/${id}`);
  }

  // Team API
  async getTeam(params?: TeamQueryParams): Promise<TeamListData> {
    const queryParams = new URLSearchParams();
    
    if (params?.paginate) {
      queryParams.append('paginate', 'true');
      if (params.perPage) {
        queryParams.append('per_page', params.perPage.toString());
      }
    }
    
    const queryString = queryParams.toString();
    const endpoint = `/team${queryString ? `?${queryString}` : ''}`;
    
    return this.request<TeamListData>(endpoint);
  }

  async getTeamMember(id: number): Promise<{ team: Team }> {
    return this.request<{ team: Team }>(`/team/${id}`);
  }

  async getTeamStats(): Promise<TeamStats> {
    return this.request<TeamStats>('/team-stats');
  }
}

export const apiService = new ApiService();
```

### 3. React Component Examples

#### Team Grid Component
```tsx
// components/TeamGrid.tsx
import React from 'react';
import { useTeam } from '../hooks/useTeam';

const TeamGrid: React.FC = () => {
  const { teamData, loading, error } = useTeam();

  if (loading) {
    return <div className="loading">Loading team members...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="team-grid">
      <h2>Our Team ({teamData?.total_count || 0} members)</h2>
      <div className="team-members">
        {teamData?.teams.map((member) => (
          <div key={member.id} className="team-card">
            {member.image_url && (
              <img 
                src={member.image_url} 
                alt={member.name}
                className="team-avatar"
              />
            )}
            
            <h3>{member.name}</h3>
            <p className="position">{member.position}</p>
            <p className="location">{member.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamGrid;
```

#### Paginated Team List
```tsx
// components/PaginatedTeamList.tsx
import React, { useState } from 'react';
import { useTeam } from '../hooks/useTeam';

const PaginatedTeamList: React.FC = () => {
  const [perPage, setPerPage] = useState(6);
  const { teamData, loading, error } = useTeam(true, perPage);

  if (loading) {
    return <div className="loading">Loading team members...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="paginated-team-list">
      <div className="team-controls">
        <select 
          value={perPage} 
          onChange={(e) => setPerPage(Number(e.target.value))}
        >
          <option value={6}>6 per page</option>
          <option value={12}>12 per page</option>
          <option value={24}>24 per page</option>
        </select>
      </div>

      <div className="team-grid">
        {teamData?.teams.map((member) => (
          <div key={member.id} className="team-card">
            {member.image_url && (
              <img 
                src={member.image_url} 
                alt={member.name}
                className="team-avatar"
              />
            )}
            <h3>{member.name}</h3>
            <p className="position">{member.position}</p>
            <p className="location">{member.location}</p>
          </div>
        ))}
      </div>

      {teamData?.pagination && (
        <div className="pagination-info">
          <p>
            Page {teamData.pagination.current_page} of {teamData.pagination.last_page}
            {' '}({teamData.pagination.total} total members)
          </p>
          {teamData.pagination.has_more_pages && (
            <p>More pages available</p>
          )}
        </div>
      )}
    </div>
  );
};

export default PaginatedTeamList;
```

#### Team Statistics Component
```tsx
// components/TeamStats.tsx
import React from 'react';
import { useTeamStats } from '../hooks/useTeam';

const TeamStats: React.FC = () => {
  const { stats, loading, error } = useTeamStats();

  if (loading) {
    return <div className="loading">Loading team statistics...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  if (!stats) {
    return <div className="no-data">No statistics available</div>;
  }

  return (
    <div className="team-stats">
      <h2>Team Statistics</h2>
      
      <div className="stats-overview">
        <div className="stat-card">
          <h3>Active Members</h3>
          <p className="stat-number">{stats.total_active}</p>
        </div>
        <div className="stat-card">
          <h3>Total Members</h3>
          <p className="stat-number">{stats.total_members}</p>
        </div>
      </div>

      <div className="stats-breakdown">
        <div className="positions-chart">
          <h3>By Position</h3>
          {stats.positions.map((position) => (
            <div key={position.position} className="stat-bar">
              <span className="label">{position.position}</span>
              <span className="count">{position.count}</span>
            </div>
          ))}
        </div>

        <div className="locations-chart">
          <h3>By Location</h3>
          {stats.locations.map((location) => (
            <div key={location.location} className="stat-bar">
              <span className="label">{location.location}</span>
              <span className="count">{location.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamStats;
```

### 4. With React Query (Recommended)

```typescript
// hooks/useTeamQuery.ts
import { useQuery } from '@tanstack/react-query';
import { apiService } from '../services/apiService';

export const useTeamQuery = (paginate = false, perPage = 10) => {
  return useQuery({
    queryKey: ['team', paginate, perPage],
    queryFn: () => apiService.getTeam({ paginate, perPage }),
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useTeamMemberQuery = (id: number) => {
  return useQuery({
    queryKey: ['teamMember', id],
    queryFn: () => apiService.getTeamMember(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
  });
};

export const useTeamStatsQuery = () => {
  return useQuery({
    queryKey: ['teamStats'],
    queryFn: () => apiService.getTeamStats(),
    staleTime: 10 * 60 * 1000, // 10 minutes
    cacheTime: 15 * 60 * 1000, // 15 minutes
  });
};
```

---

## Team API Testing Examples

### Using curl
```bash
# Get all team members
curl -X GET "http://localhost:8000/api/v1/team" \
  -H "Accept: application/json"

# Get paginated team members
curl -X GET "http://localhost:8000/api/v1/team?paginate=true&per_page=5" \
  -H "Accept: application/json"

# Get single team member
curl -X GET "http://localhost:8000/api/v1/team/1" \
  -H "Accept: application/json"

# Get team statistics
curl -X GET "http://localhost:8000/api/v1/team-stats" \
  -H "Accept: application/json"
```

### Using JavaScript (Browser Console)
```javascript
// Test team endpoints in browser console
fetch('/api/v1/team')
  .then(response => response.json())
  .then(data => console.log('All team:', data));

fetch('/api/v1/team?paginate=true&per_page=5')
  .then(response => response.json())
  .then(data => console.log('Paginated team:', data));

fetch('/api/v1/team-stats')
  .then(response => response.json())
  .then(data => console.log('Team stats:', data));
```
