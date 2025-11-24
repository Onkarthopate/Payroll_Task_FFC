// app/buyNow/page.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Button, Grid, CardMedia, Divider } from '@mui/material';
import { useRouter } from 'next/navigation';
import { Product } from '../Type/Type';
import { getProductImage } from '../utils/imageUtils';

const BuyNowPage: React.FC = () => {
  const [product, setProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const router = useRouter();

  useEffect(() => {
    const single = localStorage.getItem('buyNowProduct');
    const cart = localStorage.getItem('buyNowCart');

    if (single) setProduct(JSON.parse(single));
    else if (cart) setCartItems(JSON.parse(cart));
  }, []);

  const handlePlaceOrder = () => {
    alert('Order placed successfully!');
    localStorage.removeItem('buyNowProduct');
    localStorage.removeItem('buyNowCart');
    router.push('/products'); // redirect to order summary
  };

  const total = cartItems
    .reduce(
      (sum, item) =>
        sum + (item.price - (item.price * (item.discount || 0)) / 100),
      0
    )
    .toFixed(2);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
        Confirm Your Order
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        {product ? (
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={4}>
              <CardMedia
                component="img"
                image={getProductImage(product) || '/images/default.jpg'}
                alt={product.name}
                sx={{ borderRadius: 2, height: 250, objectFit: 'cover' }}
              />
            </Grid>
            <Grid item xs={12} md={8}>
              <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                {product.name}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
                Category: {product?.category?.name || '-'}
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                Price: $
                {(product.price - (product.price * (product.discount || 0)) / 100).toFixed(2)}
              </Typography>
              <Typography variant="body2" sx={{ textDecoration: 'line-through', color: 'gray' }}>
                ${product.price}
              </Typography>
              {product.discount && (
                <Typography variant="body2" color="red">
                  {product.discount}% OFF
                </Typography>
              )}
            </Grid>
          </Grid>
        ) : (
          cartItems.map((item) => (
            <Box key={item.id} sx={{ mb: 2 }}>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={3}>
                  <CardMedia
                    component="img"
                    image={getProductImage(product) || '/images/default.jpg'}
                    alt={item.name}
                    sx={{ borderRadius: 2, height: 100, objectFit: 'cover' }}
                  />
                </Grid>
                <Grid item xs={9}>
                  <Typography variant="h6">{item.name}</Typography>
                  <Typography color="text.secondary">Category: {item.category || '-'}</Typography>
                  <Typography color="green">
                    ${(item.price - (item.price * (item.discount || 0)) / 100).toFixed(2)}
                  </Typography>
                </Grid>
              </Grid>
              <Divider sx={{ my: 2 }} />
            </Box>
          ))
        )}
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6">Payment Summary</Typography>
        <Divider sx={{ my: 2 }} />

        {product ? (
          <Typography variant="body1">
            Amount to Pay: $
            {(product.price - (product.price * (product.discount || 0)) / 100).toFixed(2)}
          </Typography>
        ) : (
          <Typography variant="body1">Total Amount: ${total}</Typography>
        )}

        <Button
          variant="contained"
          color="success"
          fullWidth
          sx={{ mt: 3, borderRadius: 2, fontWeight: 'bold' }}
          onClick={handlePlaceOrder}
        >
          Place Order
        </Button>
      </Paper>
    </Box>
  );
};

export default BuyNowPage;
