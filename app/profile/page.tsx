'use client';

import React from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  Avatar, 
  Divider, 
  Chip,
  Paper
} from '@mui/material';
import DashboardLayout from '../src/components/layout/DashboardLayout';
import { useAuthStore } from '../src/store/useAuthStore';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import CakeIcon from '@mui/icons-material/Cake';
import WorkIcon from '@mui/icons-material/Work';
import LocationOnIcon from '@mui/icons-material/LocationOn';

interface DetailItemProps {
  label: string;
  value: string | number | null | undefined;
}

const DetailItem = ({ label, value }: DetailItemProps) => (
  <Box sx={{ mb: 2 }}>
    <Typography
      variant="caption"
      sx={{ 
        display: 'block', 
        mb: 0.75, 
        fontWeight: 700, 
        textTransform: 'uppercase', 
        letterSpacing: 1,
        color: 'var(--color-gray-mid)',
        fontSize: '0.7rem'
      }}
    >
      {label}
    </Typography>
    <Typography 
      variant="body2" 
      sx={{ 
        fontWeight: 500, 
        color: 'var(--color-black)',
        fontSize: '0.9rem'
      }}
    >
      {value || '—'}
    </Typography>
  </Box>
);

interface SectionCardProps {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}

const SectionCard = ({ icon, title, children }: SectionCardProps) => (
  <Card 
    elevation={0}
    sx={{ 
      height: '100%', 
      border: '1px solid var(--color-divider)',
      borderRadius: 0,
      transition: 'all 0.3s ease', 
      '&:hover': { 
        borderColor: 'var(--color-gray-dark)',
        boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
      } 
    }}
  >
    <CardContent sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2.5 }}>
        <Box sx={{ color: 'var(--color-black)', mr: 1.5, display: 'flex', alignItems: 'center' }}>
          {icon}
        </Box>
        <Typography 
          variant="subtitle1" 
          sx={{ 
            fontWeight: 700, 
            color: 'var(--color-black)',
            textTransform: 'uppercase',
            letterSpacing: 1,
            fontSize: '0.875rem'
          }}
        >
          {title}
        </Typography>
      </Box>
      <Divider sx={{ mb: 2.5, borderColor: 'var(--color-divider)' }} />
      {children}
    </CardContent>
  </Card>
);

export default function ProfilePage() {
  const user = useAuthStore(state => state.user);

  if (!user) {
    return (
      <DashboardLayout title="My Profile">
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary">
            No user data available
          </Typography>
        </Box>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="My Profile">
      {/* Header Card */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, md: 4 },
          mb: 4,
          bgcolor: 'var(--color-black)',
          color: 'var(--color-white)',
          borderRadius: 0,
          border: '1px solid var(--color-black)',
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: 'center', gap: 3 }}>
          <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
            <Avatar
              src={user.image || ''}
              alt={user.firstName || 'User'}
              sx={{
                width: 140,
                height: 140,
                mx: { xs: 'auto', sm: 0 },
                border: '4px solid var(--color-white)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
              }}
            />
          </Box>
          <Box sx={{ flex: 1, textAlign: { xs: 'center', sm: 'left' } }}>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, color: 'var(--color-white)' }}>
              {user.firstName} {user.lastName}
            </Typography>
            <Typography variant="subtitle1" sx={{ color: 'var(--color-gray-light)', mb: 2, fontSize: '1rem' }}>
              @{user.username}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: { xs: 'center', sm: 'flex-start' } }}>
              <Chip 
                label={user.gender} 
                size="small" 
                variant="outlined" 
                sx={{ 
                  borderColor: 'var(--color-gray-mid)', 
                  color: 'var(--color-gray-light)',
                  fontSize: '0.75rem',
                  '&:hover': {
                    borderColor: 'var(--color-white)',
                    color: 'var(--color-white)'
                  }
                }} 
              />
              <Chip 
                label={`Age: ${user.age}`} 
                size="small" 
                variant="outlined" 
                sx={{ 
                  borderColor: 'var(--color-gray-mid)', 
                  color: 'var(--color-gray-light)',
                  fontSize: '0.75rem',
                  '&:hover': {
                    borderColor: 'var(--color-white)',
                    color: 'var(--color-white)'
                  }
                }} 
              />
              <Chip 
                label={user.role || 'User'} 
                size="small" 
                sx={{ 
                  bgcolor: 'var(--color-white)',
                  color: 'var(--color-black)',
                  fontWeight: 700,
                  fontSize: '0.75rem'
                }} 
              />
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* Personal Information Section */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 4 }}>
        <Box>
          <SectionCard icon={<PersonIcon />} title="Personal Information">
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <DetailItem label="First Name" value={user.firstName} />
              <DetailItem label="Last Name" value={user.lastName} />
              <DetailItem label="Maiden Name" value={user.maidenName} />
              <DetailItem label="Age" value={user.age} />
              <DetailItem label="Gender" value={user.gender} />
              <DetailItem label="Birth Date" value={user.birthDate} />
            </Box>
            <Divider sx={{ my: 2, borderColor: 'var(--color-divider)' }} />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <DetailItem label="Blood Group" value={user.bloodGroup} />
              <DetailItem label="Height" value={user.height ? `${user.height} cm` : undefined} />
              <DetailItem label="Weight" value={user.weight ? `${user.weight} kg` : undefined} />
              <DetailItem label="Eye Color" value={user.eyeColor} />
            </Box>
            {user.hair && (
              <>
                <Divider sx={{ my: 2, borderColor: 'var(--color-divider)' }} />
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                  <DetailItem label="Hair Color" value={user.hair.color} />
                  <DetailItem label="Hair Type" value={user.hair.type} />
                </Box>
              </>
            )}
          </SectionCard>
        </Box>

        <Box>
          <SectionCard icon={<LocationOnIcon />} title="Address">
            <DetailItem label="Street" value={user.address?.address} />
            <DetailItem label="City" value={user.address?.city} />
            <DetailItem label="State" value={user.address?.state} />
            <DetailItem label="Postal Code" value={user.address?.postalCode} />
            <DetailItem label="Country" value={user.address?.country} />
            {user.address?.coordinates && (
              <>
                <Divider sx={{ my: 2, borderColor: 'var(--color-divider)' }} />
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                  <DetailItem label="Latitude" value={user.address.coordinates.lat} />
                  <DetailItem label="Longitude" value={user.address.coordinates.lng} />
                </Box>
              </>
            )}
          </SectionCard>
        </Box>
      </Box>

      {/* Contact & Company Section */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
        <Box>
          <SectionCard icon={<EmailIcon />} title="Contact Information">
            <DetailItem label="Email" value={user.email} />
            <DetailItem label="Phone" value={user.phone} />
            <DetailItem label="University" value={user.university} />
          </SectionCard>
        </Box>

        <Box>
          <SectionCard icon={<WorkIcon />} title="Company Details">
            <DetailItem label="Company Name" value={user.company?.name} />
            <DetailItem label="Job Title" value={user.company?.title} />
            <DetailItem label="Department" value={user.company?.department} />
            {user.company?.address && (
              <>
                <Divider sx={{ my: 2, borderColor: 'var(--color-divider)' }} />
                <DetailItem label="Office Address" value={user.company.address.address} />
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                  <DetailItem label="City" value={user.company.address.city} />
                  <DetailItem label="State" value={user.company.address.state} />
                  <DetailItem label="Postal Code" value={user.company.address.postalCode} />
                  <DetailItem label="Country" value={user.company.address.country} />
                </Box>
              </>
            )}
          </SectionCard>
        </Box>
      </Box>
    </DashboardLayout>
  );
}
