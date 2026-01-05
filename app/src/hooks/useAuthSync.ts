import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useAuthStore } from '../store/useAuthStore';

/**
 * useAuthSync - Synchronizes NextAuth session to Zustand + localStorage
 * 
 * Call this hook in components that need real-time auth sync.
 * Fetches complete user data from DummyJSON API using access token.
 * Automatically syncs token and complete user data to Zustand.
 * 
 * Benefits:
 * - Keeps Zustand in sync with NextAuth session
 * - Fetches complete user profile (address, company, bank, etc.)
 * - Enables token access throughout app via useAuthStore
 * - Persists to localStorage via Zustand persist middleware
 * - Handles session refresh automatically
 */
export function useAuthSync() {
  const { data: session, status } = useSession();
  const setSession = useAuthStore(state => state.setSession);

  useEffect(() => {
    const fetchCompleteUserData = async () => {
      if (status === 'authenticated' && session?.user) {
        const accessToken = (session.user as any).accessToken;
        const basicUserData = (session.user as any).userData;

        if (accessToken) {
          try {
            // Fetch complete user profile using the access token
            const response = await fetch('https://dummyjson.com/auth/me', {
              method: 'GET',
              headers: {
                'Authorization': `Bearer ${accessToken}`,
              },
            });

            if (response.ok) {
              const completeUserData = await response.json();
              
              // Sync complete user data to Zustand (automatically persists to localStorage)
              setSession(accessToken, completeUserData);
            } else {
              // Fallback to basic user data if fetch fails
              console.warn('useAuthSync - Failed to fetch complete user data, using basic data');
              setSession(accessToken, basicUserData);
            }
          } catch (error) {
            console.error('useAuthSync - Error fetching complete user data:', error);
            // Fallback to basic user data
            if (basicUserData) {
              setSession(accessToken, basicUserData);
            }
          }
        }
      }
    };

    fetchCompleteUserData();
  }, [session, status, setSession]);

  return { session, status };
}
