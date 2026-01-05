import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AuthState } from '../types/auth';

/**
 * useAuthStore - Authentication state management with NextAuth + localStorage persistence
 * 
 * Architecture:
 * - NextAuth (server-side): Handles credential validation, session management, JWT creation
 * - Zustand (client-side): Manages UI state and provides token access
 * - localStorage: Persists token and user data across page reloads
 * 
 * Why this pattern:
 * 👉 NextAuth: Industry standard, secure session handling, CSRF protection
 * 👉 Zustand: Simple client state, reactive UI updates
 * 👉 localStorage: Persistence layer for offline availability
 * 
 * Data flow:
 * 1. User logs in via NextAuth credentials provider
 * 2. NextAuth validates with DummyJSON and creates JWT session
 * 3. Session is available via useSession() hook
 * 4. Zustand reads session and persists token to localStorage
 * 5. On page reload, Zustand rehydrates from localStorage
 * 6. API interceptor uses token from Zustand for all requests
 */

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      /**
       * Sync session from NextAuth to Zustand
       * Called after successful NextAuth login or on page load via useEffect
       */
      setSession: (token: string | null, user: any | null) => {
        set({
          token,
          user,
          isAuthenticated: !!(token && user),
          error: null,
        });
      },

      /**
       * Clear auth state on logout
       */
      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          error: null,
        });
      },

      /**
       * Set error state
       */
      setError: (error: string | null) => {
        set({ error });
      },

      /**
       * Set loading state
       */
      setLoading: (isLoading: boolean) => {
        set({ isLoading });
      },
    }),
    {
      name: 'auth-storage', // localStorage key
      version: 1,
    }
  )
);
