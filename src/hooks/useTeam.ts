import { useQuery } from '@tanstack/react-query';
import { API_CONFIG, buildApiUrl, handleApiError } from '../lib/api-config';
import { logApiCall } from '../lib/utils-api';

// Define the Team interface based on API documentation
export interface Team {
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

// Define pagination interface
export interface Pagination {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  has_more_pages: boolean;
}

// Define team statistics interface
export interface TeamStats {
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

// Define the API response structure
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

// Response structure for team list (non-paginated)
interface TeamListResponse {
  teams: Team[];
  total_count: number;
}

// Response structure for team list (paginated)
interface TeamPaginatedResponse {
  teams: Team[];
  pagination: Pagination;
}

// Response structure for single team member
interface TeamMemberResponse {
  team: Team;
}

// Parameters for fetching teams
export interface TeamsParams {
  paginate?: boolean;
  per_page?: number;
}

// Function to fetch all team members
const fetchTeams = async (params: TeamsParams = {}): Promise<{ teams: Team[]; pagination?: Pagination; total_count?: number }> => {
  try {
    const searchParams = new URLSearchParams();
    
    if (params.paginate) {
      searchParams.append('paginate', 'true');
      if (params.per_page) {
        searchParams.append('per_page', params.per_page.toString());
      }
    }
    
    const endpoint = `${API_CONFIG.ENDPOINTS.TEAMS}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;
    logApiCall(endpoint);
    
    const response = await fetch(buildApiUrl(endpoint));
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result: ApiResponse<TeamListResponse | TeamPaginatedResponse> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to fetch team members');
    }
    
    // Sort by sort_order to ensure correct display order
    const sortedTeams = result.data.teams.sort((a, b) => a.sort_order - b.sort_order);
    
    if ('pagination' in result.data) {
      // Paginated response
      return {
        teams: sortedTeams,
        pagination: result.data.pagination,
      };
    } else {
      // Non-paginated response
      return {
        teams: sortedTeams,
        total_count: result.data.total_count,
      };
    }
  } catch (error) {
    throw handleApiError(error);
  }
};

// Function to fetch a single team member
const fetchTeamMember = async (id: number): Promise<Team> => {
  try {
    const endpoint = API_CONFIG.ENDPOINTS.TEAM_BY_ID(id);
    logApiCall(endpoint);
    
    const response = await fetch(buildApiUrl(endpoint));
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result: ApiResponse<TeamMemberResponse> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to fetch team member');
    }
    
    return result.data.team;
  } catch (error) {
    throw handleApiError(error);
  }
};

// Function to fetch team statistics
const fetchTeamStats = async (): Promise<TeamStats> => {
  try {
    const endpoint = API_CONFIG.ENDPOINTS.TEAM_STATS;
    logApiCall(endpoint);
    
    const response = await fetch(buildApiUrl(endpoint));
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result: ApiResponse<TeamStats> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to fetch team statistics');
    }
    
    return result.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

// Custom hook to fetch all team members
export const useTeams = (params: TeamsParams = {}) => {
  return useQuery({
    queryKey: ['teams', params],
    queryFn: () => fetchTeams(params),
    staleTime: API_CONFIG.CACHE.STALE_TIME,
    retry: API_CONFIG.RETRY.ATTEMPTS,
    retryDelay: API_CONFIG.RETRY.DELAY,
  });
};

// Custom hook to fetch a single team member
export const useTeamMember = (id: number) => {
  return useQuery({
    queryKey: ['team', id],
    queryFn: () => fetchTeamMember(id),
    enabled: !!id,
    staleTime: API_CONFIG.CACHE.STALE_TIME,
    retry: API_CONFIG.RETRY.ATTEMPTS,
    retryDelay: API_CONFIG.RETRY.DELAY,
  });
};

// Custom hook to fetch team statistics
export const useTeamStats = () => {
  return useQuery({
    queryKey: ['team-stats'],
    queryFn: fetchTeamStats,
    staleTime: API_CONFIG.CACHE.STALE_TIME,
    retry: API_CONFIG.RETRY.ATTEMPTS,
    retryDelay: API_CONFIG.RETRY.DELAY,
  });
};
