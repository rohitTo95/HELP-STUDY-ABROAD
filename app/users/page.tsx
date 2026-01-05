'use client';

import React, { useState, useCallback, useMemo } from 'react';
import { 
  Paper, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  TablePagination, 
  TextField, 
  Button, 
  Avatar,
  Stack,
  Typography,
  Box
} from '@mui/material';
import DashboardLayout from '../src/components/layout/DashboardLayout';
import { useUserStore } from '../src/store/useUserStore';
import { useDebounce } from '../src/hooks/useDebounce';
import { LoadingState, ErrorState, EmptyState } from '../src/components/common/UIStates';
import Link from 'next/link';
import { User } from '../src/types/user';

interface UserRowProps {
  user: User;
}

const UserRow = React.memo(({ user }: UserRowProps) => (
  <TableRow 
    hover 
    sx={{
      '&:hover': {
        bgcolor: 'var(--color-bg-alt)'
      },
      '& td': {
        borderBottom: '1px solid var(--color-divider)'
      }
    }}
  >
    <TableCell>
      <Stack direction="row" spacing={2} alignItems="center">
        <Avatar 
          src={user.image || ''} 
          alt={`${user.firstName} ${user.lastName}`}
          sx={{
            bgcolor: 'var(--color-black)',
            border: '2px solid var(--color-divider)'
          }}
        />
        <Typography variant="body2" sx={{ fontWeight: 600, color: 'var(--color-black)' }}>
          {`${user.firstName} ${user.lastName}`}
        </Typography>
      </Stack>
    </TableCell>
    <TableCell>
      <Typography variant="body2" sx={{ color: 'var(--color-gray-dark)' }}>
        {user.email}
      </Typography>
    </TableCell>
    <TableCell>
      <Typography variant="body2" sx={{ textTransform: 'capitalize', color: 'var(--color-gray-dark)' }}>
        {user.gender}
      </Typography>
    </TableCell>
    <TableCell>
      <Typography variant="body2" sx={{ color: 'var(--color-gray-dark)' }}>
        {user.phone}
      </Typography>
    </TableCell>
    <TableCell>
      <Typography variant="body2" sx={{ color: 'var(--color-gray-dark)' }}>
        {user.company?.name}
      </Typography>
    </TableCell>
    <TableCell align="right">
      <Button 
        component={Link} 
        href={`/users/${user.id}`} 
        variant="outlined" 
        size="small"
        sx={{
          borderColor: 'var(--color-black)',
          color: 'var(--color-black)',
          fontWeight: 600,
          borderRadius: 0,
          minWidth: 80,
          '&:hover': {
            borderColor: 'var(--color-black)',
            bgcolor: 'var(--color-black)',
            color: 'var(--color-white)'
          }
        }}
      >
        View
      </Button>
    </TableCell>
  </TableRow>
));

UserRow.displayName = 'UserRow';

export default function UsersPage() {
  // Use selectors to subscribe only to needed store state
  const users = useUserStore(state => state.users);
  const total = useUserStore(state => state.total);
  const isLoading = useUserStore(state => state.isLoading);
  const error = useUserStore(state => state.error);
  const fetchUsers = useUserStore(state => state.fetchUsers);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState('');

  const loadUsers = useCallback(() => {
    fetchUsers(rowsPerPage, page * rowsPerPage, search);
  }, [fetchUsers, rowsPerPage, page, search]);

  // Debounce the load function
  useDebounce(loadUsers, 500);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
    setPage(0);
  };

  const content = useMemo(() => {
    if (isLoading && users.length === 0) return <LoadingState />;
    if (error) return <ErrorState message={error} />;
    if (users.length === 0) return <EmptyState message="No users found" />;

    return (
      <Paper 
        elevation={0}
        sx={{ 
          width: '100%', 
          overflow: 'hidden',
          border: '1px solid var(--color-divider)',
          borderRadius: 0
        }}
      >
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader aria-label="users table">
            <TableHead>
              <TableRow>
                <TableCell 
                  sx={{ 
                    bgcolor: 'var(--color-black)', 
                    color: 'var(--color-white)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                    fontSize: '0.75rem',
                    borderBottom: '2px solid var(--color-black)'
                  }}
                >
                  Name
                </TableCell>
                <TableCell 
                  sx={{ 
                    bgcolor: 'var(--color-black)', 
                    color: 'var(--color-white)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                    fontSize: '0.75rem',
                    borderBottom: '2px solid var(--color-black)'
                  }}
                >
                  Email
                </TableCell>
                <TableCell 
                  sx={{ 
                    bgcolor: 'var(--color-black)', 
                    color: 'var(--color-white)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                    fontSize: '0.75rem',
                    borderBottom: '2px solid var(--color-black)'
                  }}
                >
                  Gender
                </TableCell>
                <TableCell 
                  sx={{ 
                    bgcolor: 'var(--color-black)', 
                    color: 'var(--color-white)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                    fontSize: '0.75rem',
                    borderBottom: '2px solid var(--color-black)'
                  }}
                >
                  Phone
                </TableCell>
                <TableCell 
                  sx={{ 
                    bgcolor: 'var(--color-black)', 
                    color: 'var(--color-white)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                    fontSize: '0.75rem',
                    borderBottom: '2px solid var(--color-black)'
                  }}
                >
                  Company
                </TableCell>
                <TableCell 
                  align="right"
                  sx={{ 
                    bgcolor: 'var(--color-black)', 
                    color: 'var(--color-white)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                    fontSize: '0.75rem',
                    borderBottom: '2px solid var(--color-black)'
                  }}
                >
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <UserRow key={user.id} user={user} />
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={total}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          sx={{
            borderTop: '1px solid var(--color-divider)',
            '& .MuiTablePagination-toolbar': {
              color: 'var(--color-gray-dark)',
            },
            '& .MuiTablePagination-selectLabel': {
              color: 'var(--color-gray-dark)',
              fontWeight: 600,
            },
            '& .MuiTablePagination-displayedRows': {
              color: 'var(--color-gray-dark)',
              fontWeight: 600,
            },
            '& .MuiIconButton-root': {
              color: 'var(--color-gray-dark)',
              '&:hover': {
                bgcolor: 'var(--color-bg-alt)',
              },
              '&.Mui-disabled': {
                color: 'var(--color-gray-light)',
              }
            },
            '& .MuiSelect-select': {
              color: 'var(--color-black)',
              fontWeight: 600,
            }
          }}
        />
      </Paper>
    );
  }, [users, total, isLoading, error, rowsPerPage, page]);

  return (
    <DashboardLayout title="Users">
      <Box sx={{ mb: 4 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search users by name, email, or company..."
          value={search}
          onChange={handleSearchChange}
          size="small"
          sx={{ 
            maxWidth: 500,
            border: '2px solid var(--color-divider)',
            '& .MuiOutlinedInput-root': {
              borderRadius: 0,
              '& fieldset': {
                borderColor: 'transparent',
              },
              '&:hover fieldset': {
                borderColor: 'transparent',
              },
              '&.Mui-focused fieldset': {
                borderColor: 'transparent',
              },
            },
            '& .MuiInputBase-input': {
              color: 'var(--color-black)',
              fontWeight: 500,
            },
            '& .MuiInputBase-input::placeholder': {
              color: 'var(--color-gray-mid)',
              opacity: 1
            }
          }}
        />
      </Box>
      {content}
    </DashboardLayout>
  );
}
