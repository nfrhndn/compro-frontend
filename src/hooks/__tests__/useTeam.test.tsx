// Example test file for Team API integration
// To use this, install testing dependencies: npm install --save-dev vitest @testing-library/react @testing-library/jest-dom

/*
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTeams, useTeamMember, useTeamStats, type Team } from '../useTeam';
import { ReactNode } from 'react';

// Mock fetch globally
global.fetch = vi.fn();

// Mock team data
const mockTeamMembers: Team[] = [
  {
    id: 1,
    name: 'John Doe',
    position: 'CEO',
    location: 'New York',
    image: 'team/john-doe.jpg',
    image_url: 'https://example.com/storage/team/john-doe.jpg',
    sort_order: 1,
    is_active: true,
    created_at: '2025-06-11T10:00:00.000000Z',
    updated_at: '2025-06-11T10:00:00.000000Z',
  },
  {
    id: 2,
    name: 'Jane Smith',
    position: 'CTO',
    location: 'San Francisco',
    image: null,
    image_url: null,
    sort_order: 2,
    is_active: true,
    created_at: '2025-06-11T10:00:00.000000Z',
    updated_at: '2025-06-11T10:00:00.000000Z',
  },
];

const mockTeamStats = {
  total_active: 2,
  total_members: 2,
  positions: [
    { position: 'CEO', count: 1 },
    { position: 'CTO', count: 1 },
  ],
  locations: [
    { location: 'New York', count: 1 },
    { location: 'San Francisco', count: 1 },
  ],
};

// Wrapper component for React Query
const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe('useTeams Hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should fetch all team members successfully', async () => {
    const mockFetch = fetch as jest.MockedFunction<typeof fetch>;
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        success: true,
        data: {
          teams: mockTeamMembers,
          total_count: 2,
        },
        message: 'Team members retrieved successfully',
      }),
    } as Response);

    const { result } = renderHook(() => useTeams(), {
      wrapper: createWrapper(),
    });

    // Initially loading
    expect(result.current.isLoading).toBe(true);

    // Wait for the data to load
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    // Check the result
    expect(result.current.data?.teams).toEqual(mockTeamMembers);
    expect(result.current.data?.total_count).toBe(2);
    expect(result.current.error).toBeNull();
    expect(fetch).toHaveBeenCalledWith('http://127.0.0.1:8000/api/v1/team');
  });

  it('should fetch paginated team members', async () => {
    const mockFetch = fetch as jest.MockedFunction<typeof fetch>;
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        success: true,
        data: {
          teams: mockTeamMembers,
          pagination: {
            current_page: 1,
            last_page: 1,
            per_page: 10,
            total: 2,
            has_more_pages: false,
          },
        },
        message: 'Team members retrieved successfully',
      }),
    } as Response);

    const { result } = renderHook(() => useTeams({ paginate: true, per_page: 10 }), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.data?.teams).toEqual(mockTeamMembers);
    expect(result.current.data?.pagination).toBeDefined();
    expect(fetch).toHaveBeenCalledWith('http://127.0.0.1:8000/api/v1/team?paginate=true&per_page=10');
  });
});

describe('useTeamMember Hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should fetch a single team member successfully', async () => {
    const mockMember = mockTeamMembers[0];
    const mockFetch = fetch as jest.MockedFunction<typeof fetch>;
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        success: true,
        data: {
          team: mockMember,
        },
        message: 'Team member retrieved successfully',
      }),
    } as Response);

    const { result } = renderHook(() => useTeamMember(1), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.data).toEqual(mockMember);
    expect(result.current.error).toBeNull();
    expect(fetch).toHaveBeenCalledWith('http://127.0.0.1:8000/api/v1/team/1');
  });
});

describe('useTeamStats Hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should fetch team statistics successfully', async () => {
    const mockFetch = fetch as jest.MockedFunction<typeof fetch>;
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        success: true,
        data: mockTeamStats,
        message: 'Team statistics retrieved successfully',
      }),
    } as Response);

    const { result } = renderHook(() => useTeamStats(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.data).toEqual(mockTeamStats);
    expect(result.current.error).toBeNull();
    expect(fetch).toHaveBeenCalledWith('http://127.0.0.1:8000/api/v1/team-stats');
  });
});
*/

export {};
