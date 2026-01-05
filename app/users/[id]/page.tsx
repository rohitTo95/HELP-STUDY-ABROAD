'use client';

import React, { useEffect, useState } from 'react';
import {
  Paper,
  Typography,
  Button,
  Box,
  Avatar,
  Divider,
  Chip,
  Card,
  CardContent
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PersonIcon from '@mui/icons-material/Person';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BusinessIcon from '@mui/icons-material/Business';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import SecurityIcon from '@mui/icons-material/Security';
import SchoolIcon from '@mui/icons-material/School';
import DashboardLayout from '../../src/components/layout/DashboardLayout';
import { useUserStore } from '../../src/store/useUserStore';
import { LoadingState, ErrorState } from '../../src/components/common/UIStates';
import { useParams } from 'next/navigation';
import Link from 'next/link';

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

export default function UserDetailPage() {
  const { id } = useParams();
  const { fetchUserById, isLoading, error } = useUserStore();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    if (id) {
      fetchUserById(id as string).then(setUser).catch(() => {});
    }
  }, [id, fetchUserById]);

  if (isLoading && !user)
    return (
      <DashboardLayout title="User Details">
        <LoadingState />
      </DashboardLayout>
    );
  if (error)
    return (
      <DashboardLayout title="User Details">
        <ErrorState message={error} />
      </DashboardLayout>
    );
  if (!user) return null;

  return (
    <DashboardLayout title="User Details">
      <Button
        component={Link}
        href="/users"
        startIcon={<ArrowBackIcon />}
        variant="outlined"
        sx={{ 
          mb: 3,
          borderColor: 'var(--color-black)',
          color: 'var(--color-black)',
          '&:hover': {
            borderColor: 'var(--color-gray-dark)',
            bgcolor: 'var(--color-bg-hover)'
          }
        }}
      >
        Back to Users
      </Button>

      {/* Header Card  */}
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
              src={user.image}
              alt={user.firstName}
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
              {`${user.firstName} ${user.lastName}`}
            </Typography>
            <Typography variant="subtitle1" sx={{ color: 'var(--color-gray-light)', mb: 2, fontSize: '1rem' }}>
              {user.company?.title || 'No Title'}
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
              <Box>
                <DetailItem label="Email" value={user.email} />
                <DetailItem label="Phone" value={user.phone} />
                <DetailItem label="Username" value={user.username} />
              </Box>
              <Box>
                <DetailItem label="Birth Date" value={user.birthDate} />
                <DetailItem label="Age" value={user.age} />
                <DetailItem label="Gender" value={user.gender} />
              </Box>
            </Box>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <Box>
                <DetailItem label="Blood Group" value={user.bloodGroup} />
              </Box>
              <Box>
                <DetailItem label="Eye Color" value={user.eyeColor} />
              </Box>
              <Box>
                <DetailItem label="Height" value={user.height ? `${user.height} cm` : null} />
              </Box>
              <Box>
                <DetailItem label="Weight" value={user.weight ? `${user.weight} kg` : null} />
              </Box>
            </Box>
            {user.hair && (
              <>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                  <Box>
                    <DetailItem label="Hair Color" value={user.hair.color} />
                  </Box>
                  <Box>
                    <DetailItem label="Hair Type" value={user.hair.type} />
                  </Box>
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
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                  <Box>
                    <DetailItem label="Latitude" value={user.address.coordinates.lat?.toFixed(4)} />
                  </Box>
                  <Box>
                    <DetailItem label="Longitude" value={user.address.coordinates.lng?.toFixed(4)} />
                  </Box>
                </Box>
              </>
            )}
          </SectionCard>
        </Box>
      </Box>

      {/* Company & Education Section */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 4 }}>
        <Box>
          <SectionCard icon={<BusinessIcon />} title="Company Details">
            <DetailItem label="Company Name" value={user.company?.name} />
            <DetailItem label="Job Title" value={user.company?.title} />
            <DetailItem label="Department" value={user.company?.department} />
            {user.company?.address && (
              <>
                <Divider sx={{ my: 2 }} />
                <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                  COMPANY ADDRESS
                </Typography>
                <Box sx={{ mt: 1 }}>
                  <DetailItem label="Street" value={user.company.address.address} />
                  <DetailItem label="City" value={user.company.address.city} />
                  <DetailItem label="State" value={user.company.address.state} />
                  <DetailItem label="Postal Code" value={user.company.address.postalCode} />
                  <DetailItem label="Country" value={user.company.address.country} />
                </Box>
              </>
            )}
          </SectionCard>
        </Box>

        <Box>
          <SectionCard icon={<SchoolIcon />} title="Education & Other Info">
            <DetailItem label="University" value={user.university} />
            <DetailItem label="Username" value={user.username} />
            <DetailItem label="MAC Address" value={user.macAddress} />
            <DetailItem label="IP Address" value={user.ip} />
            {user.ein && (
              <DetailItem label="EIN" value={user.ein} />
            )}
            {user.ssn && (
              <DetailItem label="SSN" value={user.ssn} />
            )}
            {user.userAgent && (
              <>
                <Divider sx={{ my: 2 }} />
                <DetailItem label="User Agent" value={user.userAgent?.substring(0, 60) + '...'} />
              </>
            )}
          </SectionCard>
        </Box>
      </Box>

      {/* Finance & Security Section */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: user.bank && user.crypto ? '1fr 1fr' : '1fr' }, gap: 3 }}>
        {user.bank && (
          <Box>
            <SectionCard icon={<CreditCardIcon />} title="Bank Details">
              <DetailItem label="Card Type" value={user.bank.cardType} />
              <DetailItem label="Card Number" value={user.bank.cardNumber?.slice(-4).padStart(user.bank.cardNumber.length, '*')} />
              <DetailItem label="Card Expiry" value={user.bank.cardExpire} />
              <DetailItem label="Currency" value={user.bank.currency} />
              <DetailItem label="IBAN" value={user.bank.iban} />
            </SectionCard>
          </Box>
        )}

        {user.crypto && (
          <Box>
            <SectionCard icon={<SecurityIcon />} title="Crypto Wallet">
              <DetailItem label="Coin" value={user.crypto.coin} />
              <DetailItem label="Network" value={user.crypto.network} />
              <DetailItem label="Wallet Address" value={user.crypto.wallet?.substring(0, 20) + '...'} />
            </SectionCard>
          </Box>
        )}
      </Box>
    </DashboardLayout>
  );
}
