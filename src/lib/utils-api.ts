import { QueryClient } from '@tanstack/react-query';

// Utility to invalidate and refetch principles data
export const refreshPrinciples = (queryClient: QueryClient) => {
  return queryClient.invalidateQueries({ queryKey: ['principles'] });
};

// Utility to invalidate a specific principle
export const refreshPrinciple = (queryClient: QueryClient, id: number) => {
  return queryClient.invalidateQueries({ queryKey: ['principle', id] });
};

// Utility to prefetch principles (useful for performance)
export const prefetchPrinciples = async (queryClient: QueryClient) => {
  await queryClient.prefetchQuery({
    queryKey: ['principles'],
    // Note: You would need to import the fetch function here or pass it as a parameter
    // This is just for demonstration of the concept
  });
};

// Utility to format error messages for user display
export const formatErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  return 'An unexpected error occurred';
};

// Utility to check if we're in development mode
export const isDevelopment = () => {
  return import.meta.env.DEV || import.meta.env.NODE_ENV === 'development';
};

// Development helper to log API calls
export const logApiCall = (endpoint: string, method: string = 'GET', data?: unknown) => {
  if (isDevelopment()) {
    console.log(`🌐 API Call: ${method} ${endpoint}`, data ? { data } : '');
  }
};

// Team-specific utilities
export const refreshTeams = (queryClient: QueryClient, params?: object) => {
  return queryClient.invalidateQueries({ queryKey: ['teams', params || {}] });
};

export const refreshTeamMember = (queryClient: QueryClient, id: number) => {
  return queryClient.invalidateQueries({ queryKey: ['team', id] });
};

export const refreshTeamStats = (queryClient: QueryClient) => {
  return queryClient.invalidateQueries({ queryKey: ['team-stats'] });
};
