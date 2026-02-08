import { useQuery } from '@tanstack/react-query';
import { API_CONFIG, buildApiUrl, handleApiError } from '../lib/api-config';
import { logApiCall } from '../lib/utils-api';

// Define the Principle interface based on API documentation
export interface Principle {
  id: number;
  title: string;
  description: string;
  image: string | null;
  icon: string | null;
  sort_order: number;
}

// Define the API response structure
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

// Function to fetch all principles
const fetchPrinciples = async (): Promise<Principle[]> => {
  try {
    const endpoint = API_CONFIG.ENDPOINTS.PRINCIPLES;
    logApiCall(endpoint);
    
    const response = await fetch(buildApiUrl(endpoint));
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result: ApiResponse<Principle[]> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to fetch principles');
    }
    
    // Sort by sort_order to ensure correct display order
    return result.data.sort((a, b) => a.sort_order - b.sort_order);
  } catch (error) {
    throw handleApiError(error);
  }
};

// Function to fetch a single principle
const fetchPrinciple = async (id: number): Promise<Principle> => {
  try {
    const endpoint = API_CONFIG.ENDPOINTS.PRINCIPLE_BY_ID(id);
    logApiCall(endpoint);
    
    const response = await fetch(buildApiUrl(endpoint));
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result: ApiResponse<Principle> = await response.json();
    
    if (!result.success) {
      throw new Error(result.message || 'Failed to fetch principle');
    }
    
    return result.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

// Custom hook to fetch all principles
export const usePrinciples = () => {
  return useQuery({
    queryKey: ['principles'],
    queryFn: fetchPrinciples,
    staleTime: API_CONFIG.CACHE.STALE_TIME,
    retry: API_CONFIG.RETRY.ATTEMPTS,
    retryDelay: API_CONFIG.RETRY.DELAY,
  });
};

// Custom hook to fetch a single principle
export const usePrinciple = (id: number) => {
  return useQuery({
    queryKey: ['principle', id],
    queryFn: () => fetchPrinciple(id),
    enabled: !!id,
    staleTime: API_CONFIG.CACHE.STALE_TIME,
    retry: API_CONFIG.RETRY.ATTEMPTS,
    retryDelay: API_CONFIG.RETRY.DELAY,
  });
};
