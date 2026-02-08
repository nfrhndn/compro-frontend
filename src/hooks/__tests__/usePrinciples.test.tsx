// This is an example test file for the usePrinciples hook
// To use this, install the required testing dependencies:
// npm install --save-dev vitest @testing-library/react @testing-library/jest-dom

/*
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { usePrinciples, usePrinciple, type Principle } from '../usePrinciples';
import { ReactNode } from 'react';

// Mock fetch globally
global.fetch = vi.fn();

// Mock data
const mockPrinciples: Principle[] = [
  {
    id: 1,
    title: 'Innovation',
    description: 'We embrace creativity and forward-thinking solutions.',
    image: '/storage/principles/innovation.jpg',
    icon: '<svg>...</svg>',
    sort_order: 1,
  },
];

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

describe('usePrinciples Hook', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should fetch principles successfully', async () => {
    // Mock successful API response
    const mockFetch = fetch as jest.MockedFunction<typeof fetch>;
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        success: true,
        data: mockPrinciples,
        message: 'Principles retrieved successfully',
      }),
    } as Response);

    const { result } = renderHook(() => usePrinciples(), {
      wrapper: createWrapper(),
    });

    // Initially loading
    expect(result.current.isLoading).toBe(true);

    // Wait for the data to load
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    // Check the result
    expect(result.current.data).toEqual(mockPrinciples);
    expect(result.current.error).toBeNull();
  });
});
*/

export {};
