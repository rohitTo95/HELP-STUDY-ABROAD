import { create } from 'zustand';
import { get as apiGet } from '../utils/api-request';

// interface 
import { User } from '../types/user';

/**
 * Cache strategy for list queries:
 * - Each query (limit, skip, search) is cached with a TTL of 5 minutes.
 * - Repeated requests for identical queries return cached data instantly.
 * - Why caching: Reduces network calls on navigation, improves UX, respects API rate limits.
 * - Invalidation: Manual via setCache, or auto-expires after TTL.
 */
interface CacheEntry {
  data: {
    users: User[];
    total: number;
  };
  timestamp: number;
}

interface CacheMap {
  [key: string]: CacheEntry;
}

interface UserState {
  users: User[];
  total: number;
  isLoading: boolean;
  error: string | null;
  cache: CacheMap;
  fetchUsers: (limit: number, skip: number, search?: string) => Promise<void>;
  fetchUserById: (id: string) => Promise<User>;
  clearCache: () => void;
}

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes in milliseconds

// Generate cache key from query parameters
const getCacheKey = (limit: number, skip: number, search: string = '') => 
  `users_${limit}_${skip}_${search}`;

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  total: 0,
  isLoading: false,
  error: null,
  cache: {},

  fetchUsers: async (limit, skip, search = '') => {
    const state = get();
    const cacheKey = getCacheKey(limit, skip, search);
    const cachedEntry = state.cache[cacheKey];
    const now = Date.now();

    // Return cached data if still valid (within TTL)
    if (cachedEntry && now - cachedEntry.timestamp < CACHE_TTL) {
      set({
        users: cachedEntry.data.users,
        total: cachedEntry.data.total,
        isLoading: false,
      });
      return;
    }

    // Fetch from API if cache miss or expired
    set({ isLoading: true, error: null });
    try {
      const url = search 
        ? `https://dummyjson.com/users/search?q=${search}&limit=${limit}&skip=${skip}`
        : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;
      
      const response = await apiGet(url);
      const newCache = { ...state.cache };
      
      // Store in cache
      newCache[cacheKey] = {
        data: {
          users: response.data.users,
          total: response.data.total,
        },
        timestamp: now,
      };

      set({
        users: response.data.users,
        total: response.data.total,
        isLoading: false,
        cache: newCache,
      });
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch users', isLoading: false });
    }
  },

  fetchUserById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiGet(`https://dummyjson.com/users/${id}`);
      set({ isLoading: false });
      return response.data;
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch user', isLoading: false });
      throw error;
    }
  },

  clearCache: () => {
    set({ cache: {} });
  },
}));
