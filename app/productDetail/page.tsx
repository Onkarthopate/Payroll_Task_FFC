// app/productDetail/page.tsx
'use client';
import React, { useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProductById } from '../redux/features/productSlice';
import { Box, Typography, Button, Grid, CardMedia, Paper, CircularProgress } from '@mui/material';
import toast from 'react-hot-toast';
import { addToCart } from '../redux/features/cartSlice';
import { RootState, AppDispatch } from '../redux/features/store';
import { getProductImage } from '../utils/imageUtils';

interface Product {
  id: string | number;
  name: string;
  price: number;
  discount?: number;
  description?: string;
  image?: string;
  images?: { imageDetails?: { path: string } }[];
  tags?: string[];
  category?: { name?: string };
}

const ProductDetail: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const productId = searchParams.get('id');
  const { single: product, loading } = useSelector((state: RootState) => state.products);
  const cartItems = useSelector((state: RootState) => state.cart.items);

  useEffect(() => {
    if (productId) dispatch(fetchProductById(productId));
  }, [dispatch, productId]);

  const handleAddToCart = () => {
    if (!product) return;

    const exists = cartItems.some((item: Product) => item.id === product.id);
    if (exists) {
      toast.error('Product already in cart — open cart to update quantity');
      return;
    }

    const payload = {
      id: product.id,
      name: product.name,
      price: Number(product.price),
      discount: Number(product.discount) || 0,
      quantity: 1,
      images: product.images?.map(img => img.imageDetails?.path) || [],
      tags: Array.isArray(product.tags) ? product.tags : ['default'],
      category: product.category?.name || '-',
      description: product.description || '',
    };

    dispatch(addToCart(payload));
    // toast.success(`${product.name} added to cart`);
  };

  const handleBuyNow = () => {
    if (!product) return;
    localStorage.setItem('buyNowProduct', JSON.stringify(product));
    router.push('/buyNow');
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!product) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6">Product not found!</Typography>
      </Box>
    );
  }

  const discountedPrice = (
    product.price - (product.price * (product.discount || 0)) / 100
  ).toFixed(2);

  return (
    <Box sx={{ p: 4, width: '100%' }}>
      <Paper elevation={4} sx={{ p: 3 }}>
        <Grid container spacing={4}>
          {/* LEFT SIDE IMAGE */}
          <Grid item xs={12} md={5}>
            <CardMedia
              component="img"
              image={getProductImage(product) || '/images/default.jpg'}
              alt={product.name}
              sx={{
                borderRadius: 2,
                width: 250,
                height: 170,
                objectFit: 'cover',
              }}
            />
          </Grid>

          {/* RIGHT SIDE DETAILS */}
          <Grid item xs={12} md={7}>
            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
              {product.name}
            </Typography>

            <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
              Category: {product.category?.name || '-'}
            </Typography>

            <Box sx={{ mb: 2 }}>
              <Typography variant="h6" sx={{ color: 'green', fontWeight: 'bold' }}>
                ${discountedPrice}
              </Typography>
              <Typography variant="body1" sx={{ textDecoration: 'line-through', color: 'gray' }}>
                ${product.price}
              </Typography>
              {product.discount && (
                <Typography variant="body2" sx={{ color: 'red' }}>
                  {product.discount}% OFF
                </Typography>
              )}
            </Box>

            <Typography variant="body1" sx={{ mb: 3 }}>
              {product.description}
            </Typography>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button variant="contained" color="primary" onClick={handleBuyNow}>
                Buy Now
              </Button>
              <Button variant="outlined" color="secondary" onClick={handleAddToCart}>
                Add to Cart
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default ProductDetail;
