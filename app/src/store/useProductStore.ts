import { create } from 'zustand';
import { get as apiGet } from '../utils/api-request';
// interface
import { Product } from '../types/product';

/**
 * Cache strategy for list queries:
 * - Each query (limit, skip, search, category) is cached with a TTL of 5 minutes.
 * - Repeated requests for identical queries return cached data instantly.
 * - Why caching: Reduces network calls on navigation, improves UX, respects API rate limits.
 * - Invalidation: Manual via clearCache, or auto-expires after TTL.
 */
interface CacheEntry {
  data: {
    products: Product[];
    total: number;
  };
  timestamp: number;
}

interface CacheMap {
  [key: string]: CacheEntry;
}

interface CategoryCacheEntry {
  data: string[];
  timestamp: number;
}

interface ProductState {
  products: Product[];
  total: number;
  isLoading: boolean;
  error: string | null;
  cache: CacheMap;
  categories: string[];
  categoriesCache: CategoryCacheEntry | null;
  isCategoriesLoading: boolean;
  fetchProducts: (limit: number, skip: number, search?: string, category?: string) => Promise<void>;
  fetchProductById: (id: string) => Promise<Product>;
  fetchCategories: () => Promise<void>;
  clearCache: () => void;
}

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes in milliseconds

// Generate cache key from query parameters
const getCacheKey = (limit: number, skip: number, search: string = '', category: string = '') =>
  `products_${limit}_${skip}_${search}_${category}`;

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  total: 0,
  isLoading: false,
  error: null,
  cache: {},
  categories: [],
  categoriesCache: null,
  isCategoriesLoading: false,

  fetchCategories: async () => {
    const state = get();
    const now = Date.now();

    // Return cached categories if still valid (within TTL)
    if (state.categoriesCache && now - state.categoriesCache.timestamp < CACHE_TTL) {
      set({ categories: state.categoriesCache.data });
      return;
    }

    // Fetch from API if cache miss or expired
    set({ isCategoriesLoading: true });
    try {
      const response = await apiGet('https://dummyjson.com/products/category-list');
      
      // Store in cache
      const newCache: CategoryCacheEntry = {
        data: response.data,
        timestamp: now,
      };

      set({
        categories: response.data,
        categoriesCache: newCache,
        isCategoriesLoading: false,
      });
    } catch (error: any) {
      set({ 
        error: error.message || 'Failed to fetch categories', 
        isCategoriesLoading: false 
      });
    }
  },

  fetchProducts: async (limit, skip, search = '', category = '') => {
    const state = get();
    const cacheKey = getCacheKey(limit, skip, search, category);
    const cachedEntry = state.cache[cacheKey];
    const now = Date.now();

    // Return cached data if still valid (within TTL)
    if (cachedEntry && now - cachedEntry.timestamp < CACHE_TTL) {
      set({
        products: cachedEntry.data.products,
        total: cachedEntry.data.total,
        isLoading: false,
      });
      return;
    }

    // Fetch from API if cache miss or expired
    set({ isLoading: true, error: null });
    try {
      let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
      
      if (search) {
        url = `https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${skip}`;
      } else if (category) {
        url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
      }

      const response = await apiGet(url);
      const newCache = { ...state.cache };

      // Store in cache
      newCache[cacheKey] = {
        data: {
          products: response.data.products,
          total: response.data.total,
        },
        timestamp: now,
      };

      set({
        products: response.data.products,
        total: response.data.total,
        isLoading: false,
        cache: newCache,
      });
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch products', isLoading: false });
    }
  },

  fetchProductById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await apiGet(`https://dummyjson.com/products/${id}`);
      set({ isLoading: false });
      return response.data;
    } catch (error: any) {
      set({ error: error.message || 'Failed to fetch product', isLoading: false });
      throw error;
    }
  },

  clearCache: () => {
    set({ cache: {}, categoriesCache: null });
  },
}));
