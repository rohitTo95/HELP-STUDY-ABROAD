'use client';

import React, { useEffect, useState } from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Box, 
  Container, 
  IconButton,
  Stack,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person';
import PeopleIcon from '@mui/icons-material/People';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { IoChevronDown } from 'react-icons/io5';
import { useAuthStore } from '../../store/useAuthStore';
import { useSession, signOut } from 'next-auth/react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
}

/**
 * DashboardLayout with NextAuth + Zustand Integration
 * 
 * Uses NextAuth's useSession() for auth check and signOut for logout
 * Fallback to Zustand state for offline scenarios
 */
export default function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const { data: session, status } = useSession();
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const user = useAuthStore(state => state.user);
  const clearAuthStore = useAuthStore(state => state.logout);
  const router = useRouter();
  const pathname = usePathname();
  
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleProfileClick = () => {
    handleMenuClose();
    setMobileMenuOpen(false);
    router.push('/profile');
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // Redirect unauthenticated users to login
  useEffect(() => {
    // Check both NextAuth session and Zustand auth state
    if (status === 'unauthenticated' && !isAuthenticated) {
      router.push('/');
    }
  }, [status, isAuthenticated, router]);

  const handleLogout = async () => {
    handleMenuClose();
    setMobileMenuOpen(false);
    // Clear Zustand store
    clearAuthStore();
    
    // Sign out from NextAuth (clears session cookie)
    await signOut({ redirect: false });
    
    // Redirect to login
    router.push('/');
  };

  if (status === 'loading' && !isAuthenticated) return null;

  // Allow access if either NextAuth session exists or Zustand auth is valid
  if (status === 'unauthenticated' && !isAuthenticated) {
    return null;
  }

  const displayName = 
    session?.user?.name || 
    (user ? `${user.firstName} ${user.lastName}` : 'User');

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="sticky" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', color: 'text.primary', mt: '1.5rem' }}>
        <Toolbar className="default-inner-spacing-left default-inner-spacing-right">
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Dashboard
          </Typography>
          
          {/* Desktop Navigation */}
          <Stack direction="row" spacing={2} alignItems="center" sx={{ display: { xs: 'none', md: 'flex' } }}>
            <Button 
              component={Link} 
              href="/users" 
              color={pathname.startsWith('/users') ? 'primary' : 'inherit'}
            >
              Users
            </Button>
            <Button 
              component={Link} 
              href="/products" 
              color={pathname.startsWith('/products') ? 'primary' : 'inherit'}
            >
              Products
            </Button>
            
            {/* User Dropdown Menu */}
            <Button
              onClick={handleMenuClick}
              sx={{
                ml: 2,
                color: 'text.primary',
                textTransform: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                fontWeight: 500,
                '&:hover': {
                  bgcolor: 'var(--color-bg-alt)'
                }
              }}
            >
              <Typography variant="body2">
                {displayName}
              </Typography>
              <IoChevronDown style={{ 
                fontSize: '1rem',
                transition: 'transform 0.2s',
                transform: open ? 'rotate(180deg)' : 'rotate(0deg)'
              }} />
            </Button>

            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleMenuClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              PaperProps={{
                elevation: 0,
                sx: {
                  mt: 1.5,
                  minWidth: 180,
                  border: '1px solid var(--color-divider)',
                  borderRadius: 0,
                  '& .MuiMenuItem-root': {
                    py: 1.5,
                    px: 2,
                    '&:hover': {
                      bgcolor: 'var(--color-bg-alt)',
                    },
                  },
                },
              }}
            >
              <MenuItem onClick={handleProfileClick}>
                <ListItemIcon>
                  <PersonIcon fontSize="small" sx={{ color: 'var(--color-gray-dark)' }} />
                </ListItemIcon>
                <ListItemText 
                  primary="My Profile" 
                  primaryTypographyProps={{
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    color: 'var(--color-black)'
                  }}
                />
              </MenuItem>
              <Divider sx={{ borderColor: 'var(--color-divider)' }} />
              <MenuItem onClick={handleLogout}>
                <ListItemIcon>
                  <LogoutIcon fontSize="small" sx={{ color: 'var(--color-gray-dark)' }} />
                </ListItemIcon>
                <ListItemText 
                  primary="Logout" 
                  primaryTypographyProps={{
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    color: 'var(--color-black)'
                  }}
                />
              </MenuItem>
            </Menu>
          </Stack>

          {/* Mobile Hamburger Menu */}
          <IconButton
            onClick={toggleMobileMenu}
            sx={{ 
              display: { xs: 'flex', md: 'none' },
              color: 'text.primary'
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={closeMobileMenu}
        PaperProps={{
          sx: {
            width: 280,
            bgcolor: 'var(--color-white)',
            borderLeft: '1px solid var(--color-divider)',
          }
        }}
      >
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          {/* Drawer Header */}
          <Box sx={{ 
            p: 2, 
            display: 'flex', 
            justifyContent: 'flex-end', 
            alignItems: 'center',
            borderBottom: '1px solid var(--color-divider)'
          }}>
            <IconButton onClick={closeMobileMenu} size="small">
              <CloseIcon />
            </IconButton>
          </Box>

          {/* User Info */}
          <Box sx={{ p: 3, borderBottom: '1px solid var(--color-divider)' }}>
            <Typography variant="body1" sx={{ fontWeight: 600, color: 'var(--color-black)', mb: 0.5 }}>
              {displayName}
            </Typography>
          </Box>

          {/* Navigation Links */}
          <List sx={{ flexGrow: 1, py: 2 }}>
            <ListItem disablePadding>
              <ListItemButton
                component={Link}
                href="/users"
                onClick={closeMobileMenu}
                sx={{
                  py: 1.5,
                  px: 3,
                  bgcolor: pathname.startsWith('/users') ? 'var(--color-bg-alt)' : 'transparent',
                  borderLeft: pathname.startsWith('/users') ? '3px solid var(--color-black)' : '3px solid transparent',
                  '&:hover': {
                    bgcolor: 'var(--color-bg-alt)',
                  }
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <PeopleIcon sx={{ color: 'var(--color-gray-dark)' }} />
                </ListItemIcon>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    fontWeight: pathname.startsWith('/users') ? 700 : 500,
                    color: pathname.startsWith('/users') ? 'var(--color-black)' : 'var(--color-gray-dark)'
                  }}
                >
                  Users
                </Typography>
              </ListItemButton>
            </ListItem>
            
            <ListItem disablePadding>
              <ListItemButton
                component={Link}
                href="/products"
                onClick={closeMobileMenu}
                sx={{
                  py: 1.5,
                  px: 3,
                  bgcolor: pathname.startsWith('/products') ? 'var(--color-bg-alt)' : 'transparent',
                  borderLeft: pathname.startsWith('/products') ? '3px solid var(--color-black)' : '3px solid transparent',
                  '&:hover': {
                    bgcolor: 'var(--color-bg-alt)',
                  }
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <Inventory2Icon sx={{ color: 'var(--color-gray-dark)' }} />
                </ListItemIcon>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    fontWeight: pathname.startsWith('/products') ? 700 : 500,
                    color: pathname.startsWith('/products') ? 'var(--color-black)' : 'var(--color-gray-dark)'
                  }}
                >
                  Products
                </Typography>
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding>
              <ListItemButton
                onClick={handleProfileClick}
                sx={{
                  py: 1.5,
                  px: 3,
                  '&:hover': {
                    bgcolor: 'var(--color-bg-alt)',
                  }
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <PersonIcon sx={{ color: 'var(--color-gray-dark)' }} />
                </ListItemIcon>
                <Typography variant="body2" sx={{ fontWeight: 500, color: 'var(--color-gray-dark)' }}>
                  My Profile
                </Typography>
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding>
              <ListItemButton
                onClick={handleLogout}
                sx={{
                  py: 1.5,
                  px: 3,
                  '&:hover': {
                    bgcolor: 'var(--color-bg-alt)',
                  }
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <LogoutIcon sx={{ color: 'var(--color-gray-dark)' }} />
                </ListItemIcon>
                <Typography variant="body2" sx={{ fontWeight: 500, color: 'var(--color-gray-dark)' }}>
                  Logout
                </Typography>
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
        <Container maxWidth="lg" className="default-inner-spacing-left default-inner-spacing-right">
          <Typography variant="h5" gutterBottom sx={{ mb: 4 }}>
            {title}
          </Typography>
          {children}
        </Container>
      </Box>
    </Box>
  );
}
