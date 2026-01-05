'use client';

import { Box, CircularProgress, Typography } from '@mui/material';

export const LoadingState = () => (
  <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="200px">
    <CircularProgress size={40} />
    <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary' }}>
      Loading...
    </Typography>
  </Box>
);

export const ErrorState = ({ message }: { message: string }) => (
  <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="200px" p={3}>
    <Typography variant="h6" color="error" gutterBottom>
      Something went wrong
    </Typography>
    <Typography variant="body2" color="text.secondary">
      {message}
    </Typography>
  </Box>
);

export const EmptyState = ({ message = 'No data found' }: { message?: string }) => (
  <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" minHeight="200px" p={3}>
    <Typography variant="body1" color="text.secondary">
      {message}
    </Typography>
  </Box>
);
