'use client';

import { useEffect, useState } from 'react';
import { 
  Paper, 
  Typography, 
  Button, 
  Box, 
  Rating, 
  Divider,
  Stack,
  Chip,
  Card,
  CardContent,
  Avatar
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import InventoryIcon from '@mui/icons-material/Inventory';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ReviewsIcon from '@mui/icons-material/Reviews';
import InfoIcon from '@mui/icons-material/Info';
import DashboardLayout from '../../src/components/layout/DashboardLayout';
import { useProductStore } from '../../src/store/useProductStore';
import { LoadingState, ErrorState } from '../../src/components/common/UIStates';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Product } from '../../src/types/product';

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

export default function ProductDetailPage() {
  const { id } = useParams();
  const fetchProductById = useProductStore(state => state.fetchProductById);
  const isLoading = useProductStore(state => state.isLoading);
  const error = useProductStore(state => state.error);
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState<string>('');

  useEffect(() => {
    if (id) {
      fetchProductById(id as string).then((data) => {
        setProduct(data);
        setSelectedImage(data.images?.[0] || '');
      })
    }
  }, [id, fetchProductById]);

  if (isLoading && !product) return <DashboardLayout title="Product Details"><LoadingState /></DashboardLayout>;
  if (error) return <DashboardLayout title="Product Details"><ErrorState message={error} /></DashboardLayout>;
  if (!product) return null;

  return (
    <DashboardLayout title="Product Details">
      <Button 
        component={Link} 
        href="/products" 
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
        Back to Products
      </Button>

      {/* Product Header */}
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
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, gap: 3 }}>
          <Box sx={{ flex: 1 }}>
            <Typography 
              variant="caption" 
              sx={{ 
                color: 'var(--color-gray-light)', 
                textTransform: 'uppercase', 
                fontWeight: 600, 
                letterSpacing: 2,
                display: 'block',
                mb: 1
              }}
            >
              {product.category}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: 'var(--color-white)' }}>
              {product.title}
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {product.tags && product.tags.map((tag: string, index: number) => (
                <Chip 
                  key={index}
                  label={tag} 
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
              ))}
            </Stack>
          </Box>
          <Box sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, mb: 1.5 }}>
              <Typography variant="h3" sx={{ fontWeight: 700, color: 'var(--color-white)' }}>
                ${product.price}
              </Typography>
              {product.discountPercentage && product.discountPercentage > 0 && (
                <Chip 
                  label={`-${product.discountPercentage?.toFixed(0)}%`} 
                  size="small"
                  sx={{ 
                    bgcolor: 'var(--color-white)',
                    color: 'var(--color-black)',
                    fontWeight: 700,
                    fontSize: '0.75rem'
                  }}
                />
              )}
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: { xs: 'flex-start', sm: 'flex-end' } }}>
              <Rating 
                value={product.rating || 0} 
                readOnly 
                precision={0.1} 
                size="small" 
                sx={{ 
                  '& .MuiRating-iconFilled': { color: 'var(--color-white)' },
                  '& .MuiRating-iconEmpty': { color: 'var(--color-gray-mid)' }
                }} 
              />
              <Typography variant="body2" sx={{ color: 'var(--color-gray-light)', fontSize: '0.875rem' }}>
                ({product.rating})
              </Typography>
            </Box>
          </Box>
        </Box>
      </Paper>

      {/* Image Gallery Section - Monochrome */}
      <Box sx={{ mb: 4 }}>
        <Paper 
          elevation={0}
          sx={{ 
            p: { xs: 3, md: 4 }, 
            border: '1px solid var(--color-divider)',
            borderRadius: 0,
            bgcolor: 'var(--color-white)'
          }}
        >
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '500px 1fr' }, gap: 5 }}>
            <Box>
              <Box 
                component="img" 
                src={selectedImage} 
                alt={product.title || 'Product'} 
                sx={{ 
                  width: '100%', 
                  height: 450, 
                  objectFit: 'contain', 
                  bgcolor: 'var(--color-bg-alt)', 
                  border: '1px solid var(--color-divider)',
                  borderRadius: 0,
                  mb: 3,
                  transition: 'all 0.3s ease'
                }} 
              />
              {product.images && product.images.length > 0 && (
                <Stack direction="row" spacing={2} sx={{ overflowX: 'auto', pb: 1 }}>
                  {product.images.map((img: string, index: number) => (
                    <Box 
                      key={index}
                      component="img"
                      src={img}
                      onClick={() => setSelectedImage(img)}
                      sx={{ 
                        width: 80, 
                        height: 80, 
                        objectFit: 'cover', 
                        cursor: 'pointer', 
                        border: selectedImage === img ? '2px solid var(--color-black)' : '1px solid var(--color-divider)',
                        borderRadius: 0,
                        bgcolor: 'var(--color-bg-alt)',
                        transition: 'all 0.2s ease',
                        '&:hover': { 
                          borderColor: 'var(--color-gray-dark)',
                          transform: 'translateY(-2px)'
                        }
                      }}
                    />
                  ))}
                </Stack>
              )}
            </Box>

            {/* Product Info - Monochrome */}
            <Box>
              <Stack direction="row" spacing={1.5} sx={{ mb: 3 }}>
                <Chip 
                  label={product.availabilityStatus || 'Unknown'} 
                  size="small"
                  icon={<InventoryIcon sx={{ fontSize: 16 }} />}
                  sx={{
                    bgcolor: product.stock && product.stock > 0 ? 'var(--color-black)' : 'var(--color-gray-mid)',
                    color: 'var(--color-white)',
                    fontWeight: 600,
                    fontSize: '0.75rem',
                    '& .MuiChip-icon': { color: 'var(--color-white)' }
                  }}
                />
                <Chip 
                  label={`${product.stock || 0} in stock`}
                  variant="outlined"
                  size="small"
                  sx={{
                    borderColor: 'var(--color-divider)',
                    color: 'var(--color-gray-dark)',
                    fontWeight: 600,
                    fontSize: '0.75rem'
                  }}
                />
              </Stack>

              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 700, 
                  mb: 2, 
                  color: 'var(--color-black)',
                  textTransform: 'uppercase',
                  letterSpacing: 1
                }}
              >
                Description
              </Typography>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: 'var(--color-gray-dark)', 
                  lineHeight: 1.8,
                  mb: 4
                }}
              >
                {product.description}
              </Typography>

              <Divider sx={{ my: 3, borderColor: 'var(--color-divider)' }} />

              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
                <DetailItem label="Brand" value={product.brand} />
                <DetailItem label="SKU" value={product.sku} />
                {product.weight && (
                  <DetailItem label="Weight" value={`${product.weight} oz`} />
                )}
                {product.dimensions && (
                  <DetailItem 
                    label="Dimensions" 
                    value={`${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm`} 
                  />
                )}
              </Box>
            </Box>
          </Box>
        </Paper>
      </Box>

      {/* Details Grid - Monochrome */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 4 }}>
        {/* Shipping & Warranty */}
        <Box>
          <SectionCard icon={<LocalShippingIcon />} title="Shipping & Warranty">
            <DetailItem label="Shipping Information" value={product.shippingInformation} />
            <DetailItem label="Warranty Information" value={product.warrantyInformation} />
            <DetailItem label="Return Policy" value={product.returnPolicy} />
            <DetailItem label="Minimum Order Quantity" value={product.minimumOrderQuantity} />
          </SectionCard>
        </Box>

        {/* Product Meta */}
        <Box>
          <SectionCard icon={<InfoIcon />} title="Additional Information">
            {product.meta && (
              <>
                <DetailItem label="Barcode" value={product.meta.barcode} />
                <DetailItem 
                  label="Created At" 
                  value={product.meta.createdAt ? new Date(product.meta.createdAt).toLocaleDateString() : '—'} 
                />
                <DetailItem 
                  label="Updated At" 
                  value={product.meta.updatedAt ? new Date(product.meta.updatedAt).toLocaleDateString() : '—'} 
                />
                {product.meta.qrCode && (
                  <Box sx={{ mt: 3 }}>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        display: 'block', 
                        mb: 1.5, 
                        fontWeight: 700,
                        color: 'var(--color-gray-mid)',
                        textTransform: 'uppercase',
                        letterSpacing: 1,
                        fontSize: '0.7rem'
                      }}
                    >
                      QR Code
                    </Typography>
                    <Box
                      component="img"
                      src={product.meta.qrCode}
                      alt="QR Code"
                      sx={{ 
                        width: 120, 
                        height: 120, 
                        border: '1px solid var(--color-divider)',
                        borderRadius: 0,
                        p: 1,
                        bgcolor: 'var(--color-white)'
                      }}
                    />
                  </Box>
                )}
              </>
            )}
          </SectionCard>
        </Box>
      </Box>

      {/* Reviews Section - Monochrome */}
      {product.reviews && product.reviews.length > 0 && (
        <Box>
          <SectionCard 
            icon={<ReviewsIcon />} 
            title={`Customer Reviews (${product.reviews.length})`}
          >
            <Stack spacing={3}>
              {product.reviews.map((review: any, index: number) => (
                <Box key={index}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar 
                        sx={{ 
                          bgcolor: 'var(--color-black)', 
                          width: 44, 
                          height: 44,
                          fontWeight: 700,
                          fontSize: '1rem'
                        }}
                      >
                        {review.reviewerName?.charAt(0) || 'U'}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: 'var(--color-black)', mb: 0.25 }}>
                          {review.reviewerName}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'var(--color-gray-mid)', fontSize: '0.75rem' }}>
                          {review.reviewerEmail}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="caption" sx={{ color: 'var(--color-gray-light)', fontSize: '0.75rem' }}>
                      {review.date ? new Date(review.date).toLocaleDateString() : ''}
                    </Typography>
                  </Box>
                  <Box sx={{ ml: 7 }}>
                    <Rating 
                      value={review.rating} 
                      readOnly 
                      size="small" 
                      sx={{ 
                        mb: 1,
                        '& .MuiRating-iconFilled': { color: 'var(--color-black)' },
                        '& .MuiRating-iconEmpty': { color: 'var(--color-divider)' }
                      }} 
                    />
                    <Typography variant="body2" sx={{ color: 'var(--color-gray-dark)', lineHeight: 1.7 }}>
                      {review.comment}
                    </Typography>
                  </Box>
                  {index < (product.reviews?.length || 0) - 1 && (
                    <Divider sx={{ mt: 3, borderColor: 'var(--color-divider)' }} />
                  )}
                </Box>
              ))}
            </Stack>
          </SectionCard>
        </Box>
      )}
    </DashboardLayout>
  );
}
