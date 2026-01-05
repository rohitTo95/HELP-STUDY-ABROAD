'use client';
import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Card, 
  CardContent, 
  TextField, 
  Button, 
  Typography, 
  Alert, 
  Container,
  CircularProgress,
} from '@mui/material';
import { signIn } from 'next-auth/react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from './src/store/useAuthStore';

/**
 * Login Page with NextAuth + Zustand Integration
 * 
 * Flow:
 * 1. User enters credentials
 * 2. signIn() calls NextAuth credentials provider
 * 3. NextAuth authenticates with DummyJSON
 * 4. On success, useSession() hook detects new session
 * 5. useEffect syncs session token to Zustand + localStorage
 * 6. User is redirected to /users dashboard
 */

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const router = useRouter();
  const { data: session, status } = useSession();
  const setAuthSession = useAuthStore(state => state.setSession);

  // Sync NextAuth session to Zustand + localStorage on login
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
              
              // Store complete user data in Zustand
              setAuthSession(accessToken, completeUserData);
              
              // Redirect to dashboard
              router.push('/users');
            } else {
              // Fallback to basic user data if fetch fails
              console.warn('Failed to fetch complete user data, using basic data');
              setAuthSession(accessToken, basicUserData);
              router.push('/users');
            }
          } catch (error) {
            console.error('Error fetching complete user data:', error);
            // Fallback to basic user data
            setAuthSession(accessToken, basicUserData);
            router.push('/users');
          }
        }
      }
    };

    fetchCompleteUserData();
  }, [status, session, setAuthSession, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      // Use NextAuth signIn with credentials provider
      const result = await signIn('credentials', {
        username,
        password,
        redirect: false, // Handle redirect manually in useEffect
      });

      if (!result?.ok) {
        setError('Invalid credentials. Please try again.');
        setIsLoading(false);
      }
      // On success, useSession() hook will trigger and sync to Zustand
    } catch (err) {
      setError('Login failed. Please try again.');
      setIsLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <Container maxWidth="sm">
        <Box 
          sx={{ 
            minHeight: '100vh', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center' 
          }}
        >
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm">
      <Box 
        sx={{ 
          minHeight: '100vh', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          bgcolor: 'var(--color-bg-alt)',
          py: 4
        }}
        className="default-inner-spacing-left default-inner-spacing-right"
      >
        <Card 
          elevation={0}
          sx={{ 
            width: '100%', 
            border: '1px solid var(--color-divider)',
            borderRadius: 0,
            bgcolor: 'var(--color-white)'
          }}
        >
          <CardContent sx={{ p: { xs: 4, sm: 6 } }}>
            <Box sx={{ textAlign: 'center', mb: 5 }}>
              <Typography 
                variant="h4" 
                component="h1" 
                sx={{ 
                  fontWeight: 700, 
                  color: 'var(--color-black)',
                  mb: 1,
                  letterSpacing: -0.5
                }}
              >
                Login
              </Typography>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: 'var(--color-gray-mid)',
                  fontSize: '0.95rem'
                }}
              >
                Enter your credentials to access the dashboard
              </Typography>
            </Box>

            {error && (
              <Alert 
                severity="error" 
                sx={{ 
                  mb: 3,
                  borderRadius: 0,
                  border: '1px solid #D32F2F',
                  bgcolor: '#FFEBEE',
                  '& .MuiAlert-icon': {
                    color: '#D32F2F'
                  },
                  '& .MuiAlert-message': {
                    color: 'var(--color-black)',
                    fontWeight: 500
                  }
                }}
              >
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Username"
                variant="outlined"
                margin="normal"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={isLoading}
                required
                sx={{
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 0,
                    '& fieldset': {
                      borderColor: 'var(--color-divider)',
                      borderWidth: 1,
                    },
                    '&:hover fieldset': {
                      borderColor: 'var(--color-gray-dark)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: 'var(--color-black)',
                      borderWidth: 2,
                    },
                  },
                  '& .MuiInputLabel-root': {
                    color: 'var(--color-gray-mid)',
                    fontWeight: 500,
                    '&.Mui-focused': {
                      color: 'var(--color-black)',
                      fontWeight: 600,
                    }
                  },
                  '& .MuiInputBase-input': {
                    color: 'var(--color-black)',
                    fontWeight: 500,
                  },
                }}
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                variant="outlined"
                margin="normal"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                required
                sx={{
                  mb: 3,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 0,
                    '& fieldset': {
                      borderColor: 'var(--color-divider)',
                      borderWidth: 1,
                    },
                    '&:hover fieldset': {
                      borderColor: 'var(--color-gray-dark)',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: 'var(--color-black)',
                      borderWidth: 2,
                    },
                  },
                  '& .MuiInputLabel-root': {
                    color: 'var(--color-gray-mid)',
                    fontWeight: 500,
                    '&.Mui-focused': {
                      color: 'var(--color-black)',
                      fontWeight: 600,
                    }
                  },
                  '& .MuiInputBase-input': {
                    color: 'var(--color-black)',
                    fontWeight: 500,
                  },
                }}
              />
              <Button
                fullWidth
                type="submit"
                variant="contained"
                size="large"
                disabled={isLoading}
                sx={{ 
                  mt: 2,
                  py: 1.5,
                  bgcolor: 'var(--color-black)',
                  color: 'var(--color-white)',
                  fontWeight: 700,
                  fontSize: '1rem',
                  letterSpacing: 1,
                  borderRadius: 0,
                  textTransform: 'uppercase',
                  '&:hover': {
                    bgcolor: 'var(--color-gray-dark)',
                  },
                  '&:disabled': {
                    bgcolor: 'var(--color-gray-light)',
                    color: 'var(--color-white)',
                  }
                }}
              >
                {isLoading ? 'Logging in...' : 'Login'}
              </Button>
            </form>

            <Box 
              sx={{ 
                mt: 4, 
                pt: 3, 
                borderTop: '1px solid var(--color-divider)',
                textAlign: 'center'
              }}
            >
              <Typography 
                variant="caption" 
                sx={{ 
                  display: 'block', 
                  color: 'var(--color-gray-mid)',
                  fontSize: '0.8rem',
                  mb: 0.5
                }}
              >
                Demo Credentials
              </Typography>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: 'var(--color-black)',
                  fontWeight: 600,
                  fontFamily: 'monospace',
                  fontSize: '0.85rem'
                }}
              >
                emilys / emilyspass
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}
