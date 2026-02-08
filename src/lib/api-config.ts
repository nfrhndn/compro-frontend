// API Configuration
export const API_CONFIG = {
  BASE_URL: 'http://127.0.0.1:8000/api/v1',
  ENDPOINTS: {
    PRINCIPLES: '/principles',
    PRINCIPLE_BY_ID: (id: number) => `/principles/${id}`,
    TEAMS: '/team',
    TEAM_BY_ID: (id: number) => `/team/${id}`,
    TEAM_STATS: '/team-stats',
  },
  RETRY: {
    ATTEMPTS: 3,
    DELAY: (attemptIndex: number) => Math.min(1000 * 2 ** attemptIndex, 30000),
  },
  CACHE: {
    STALE_TIME: 5 * 60 * 1000, // 5 minutes
  },
} as const;

// Helper function to build full API URLs
export const buildApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
};

// Network error handler
export const handleApiError = (error: unknown): Error => {
  if (error instanceof Error) {
    // Network errors
    if (error.message.includes('fetch')) {
      return new Error('Network error. Please check your connection and try again.');
    }
    
    // HTTP errors
    if (error.message.includes('HTTP error')) {
      const status = error.message.match(/status: (\d+)/)?.[1];
      switch (status) {
        case '404':
          return new Error('The requested data was not found.');
        case '500':
          return new Error('Server error. Please try again later.');
        case '503':
          return new Error('Service temporarily unavailable. Please try again later.');
        default:
          return new Error(`Request failed: ${error.message}`);
      }
    }
    
    return error;
  }
  
  return new Error('An unexpected error occurred');
};
