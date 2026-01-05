'use client';

import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { 
  Card, 
  CardContent, 
  CardMedia, 
  Typography, 
  TextField, 
  MenuItem, 
  Box, 
  Pagination,
  Rating,
  Stack,
  Button
} from '@mui/material';
import DashboardLayout from '../src/components/layout/DashboardLayout';
import { useProductStore } from '../src/store/useProductStore';
import { useDebounce } from '../src/hooks/useDebounce';
import { LoadingState, ErrorState, EmptyState } from '../src/components/common/UIStates';
import Link from 'next/link';
import { Product } from '../src/types/product';

interface ProductCardProps {
  product: Product;
}

const ProductCard = React.memo(({ product }: ProductCardProps) => (
  <Card 
    elevation={0}
    sx={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column', 
      border: '1px solid var(--color-divider)',
      borderRadius: 0,
      transition: 'all 0.3s ease', 
      '&:hover': { 
        borderColor: 'var(--color-gray-dark)',
        transform: 'translateY(-4px)',
        boxShadow: '0 8px 16px rgba(0,0,0,0.1)'
      } 
    }}
  >
    <CardMedia
      component="img"
      height="220"
      image={product.thumbnail || ''}
      alt={product.title || 'Product'}
      sx={{ 
        objectFit: 'contain', 
        p: 3, 
        bgcolor: 'var(--color-bg-alt)',
        borderBottom: '1px solid var(--color-divider)'
      }}
    />
    <CardContent sx={{ flexGrow: 1, p: 3 }}>
      <Typography 
        variant="caption" 
        sx={{ 
          display: 'block',
          color: 'var(--color-gray-mid)', 
          mb: 1.5,
          textTransform: 'uppercase',
          fontWeight: 700,
          letterSpacing: 1,
          fontSize: '0.7rem'
        }}
      >
        {product.category}
      </Typography>
      <Typography 
        variant="subtitle1" 
        component="h2" 
        sx={{ 
          fontWeight: 700, 
          mb: 2, 
          height: '3rem', 
          overflow: 'hidden', 
          display: '-webkit-box', 
          WebkitLineClamp: 2, 
          WebkitBoxOrient: 'vertical',
          color: 'var(--color-black)',
          lineHeight: 1.4
        }}
      >
        {product.title}
      </Typography>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: 'var(--color-black)' }}>
          ${product.price}
        </Typography>
        <Rating 
          value={product.rating || 0} 
          readOnly 
          size="small" 
          precision={0.1}
          sx={{
            '& .MuiRating-iconFilled': { color: 'var(--color-black)' },
            '& .MuiRating-iconEmpty': { color: 'var(--color-divider)' }
          }}
        />
      </Stack>
    </CardContent>
    <Box sx={{ p: 3, pt: 0 }}>
      <Button 
        component={Link} 
        href={`/products/${product.id}`} 
        fullWidth 
        variant="outlined"
        sx={{
          borderColor: 'var(--color-black)',
          color: 'var(--color-black)',
          fontWeight: 600,
          borderRadius: 0,
          py: 1,
          '&:hover': {
            borderColor: 'var(--color-black)',
            bgcolor: 'var(--color-black)',
            color: 'var(--color-white)'
          }
        }}
      >
        View Details
      </Button>
    </Box>
  </Card>
));

ProductCard.displayName = 'ProductCard';

export default function ProductsPage() {
  // Use selectors to subscribe only to needed store state
  const products = useProductStore(state => state.products);
  const total = useProductStore(state => state.total);
  const isLoading = useProductStore(state => state.isLoading);
  const error = useProductStore(state => state.error);
  const fetchProducts = useProductStore(state => state.fetchProducts);
  const categories = useProductStore(state => state.categories);
  const fetchCategories = useProductStore(state => state.fetchCategories);
  const isCategoriesLoading = useProductStore(state => state.isCategoriesLoading);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const limit = 12;

  // Fetch categories with caching on component mount
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const loadProducts = useCallback(() => {
    fetchProducts(limit, (page - 1) * limit, search, category);
  }, [fetchProducts, page, search, category, limit]);

  // Debounce the load function
  useDebounce(loadProducts, 500);

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
    setPage(1);
  };

  const handleCategoryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCategory(event.target.value);
    setPage(1);
  };

  const content = useMemo(() => {
    if (isLoading && products.length === 0) return <LoadingState />;
    if (error) return <ErrorState message={error} />;
    if (products.length === 0) return <EmptyState message="No products found" />;

    return (
      <>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 3 }}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Box>
        <Box sx={{ mt: 6, display: 'flex', justifyContent: 'center' }}>
          <Pagination 
            count={Math.ceil(total / limit)} 
            page={page} 
            onChange={handlePageChange}
            sx={{
              '& .MuiPaginationItem-root': {
                color: 'var(--color-gray-dark)',
                borderColor: 'var(--color-divider)',
                borderRadius: 0,
                fontWeight: 600,
                '&:hover': {
                  bgcolor: 'var(--color-bg-alt)',
                  borderColor: 'var(--color-gray-dark)',
                },
                '&.Mui-selected': {
                  bgcolor: 'var(--color-black)',
                  color: 'var(--color-white)',
                  borderColor: 'var(--color-black)',
                  '&:hover': {
                    bgcolor: 'var(--color-gray-dark)',
                  }
                }
              }
            }}
          />
        </Box>
      </>
    );
  }, [products, total, isLoading, error, page, limit]);

  return (
    <DashboardLayout title="Products">
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 4 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search products..."
          value={search}
          onChange={handleSearchChange}
          size="small"
          sx={{ 
            maxWidth: { sm: 400 },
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
            },
            '& .MuiInputBase-input::placeholder': {
              color: 'var(--color-gray-mid)',
              opacity: 1
            }
          }}
        />
        <TextField
          select
          label="Category"
          value={category}
          onChange={handleCategoryChange}
          size="small"
          sx={{ 
            minWidth: 200,
            '& .MuiOutlinedInput-root': {
              borderRadius: 0,
              '& fieldset': {
                borderColor: 'var(--color-divider)',
              },
              '&:hover fieldset': {
                borderColor: 'var(--color-gray-dark)',
              },
              '&.Mui-focused fieldset': {
                borderColor: 'var(--color-black)',
              },
            },
            '& .MuiInputLabel-root': {
              color: 'var(--color-gray-mid)',
              '&.Mui-focused': {
                color: 'var(--color-black)',
              }
            },
            '& .MuiSelect-select': {
              color: 'var(--color-black)',
            }
          }}
        >
          <MenuItem value="" sx={{ color: 'var(--color-gray-dark)' }}>All Categories</MenuItem>
          {categories.map((cat) => (
            <MenuItem 
              key={cat} 
              value={cat} 
              sx={{ 
                textTransform: 'capitalize',
                color: 'var(--color-gray-dark)',
                '&:hover': {
                  bgcolor: 'var(--color-bg-alt)'
                },
                '&.Mui-selected': {
                  bgcolor: 'var(--color-black)',
                  color: 'var(--color-white)',
                  '&:hover': {
                    bgcolor: 'var(--color-gray-dark)',
                  }
                }
              }}
            >
              {cat}
            </MenuItem>
          ))}
        </TextField>
      </Stack>
      {content}
    </DashboardLayout>
  );
}
