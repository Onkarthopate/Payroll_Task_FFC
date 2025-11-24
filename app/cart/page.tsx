// app/checkout/page.tsx
'use client';
import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
  Grid,
  Divider,
  Paper,
} from '@mui/material';
import { useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import {
  removeFromCart,
  clearCart,
  increaseQty,
  decreaseQty,
} from '../redux/features/cartSlice';
import toast from 'react-hot-toast';
import { RootState, AppDispatch } from '../redux/features/store';
import { CartItem } from '../Type/Type';
import { getProductImage } from '../utils/imageUtils';

const CheckoutPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const cart: CartItem[] = useSelector((state: RootState) => state.cart.items || []);

  const handleBuyNow = (id: string | number) => {
    const selectedItem = cart.find((item) => item.id === id);
    if (selectedItem) {
      localStorage.setItem('buyNowCart', JSON.stringify([selectedItem]));
      router.push('/buyNow');
    }
  };

  const handleRemove = (id: string | number) => {
    dispatch(removeFromCart(id));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handleIncreaseQty = (id: string | number) => {
    dispatch(increaseQty(id));
  };

  const handleDecreaseQty = (id: string | number) => {
    dispatch(decreaseQty(id));
  };

  const handlePayment = () => {
    toast.success('Thank you for visiting ShopEase ❤️');
    setTimeout(() => {
      toast.success('Your payment has been completed successfully!');
    }, 2500);
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * Number(item.quantity || 1),
    0
  );

  const totalDiscount = cart.reduce(
    (sum, item) =>
      sum +
      (((Number(item.price) || 0) * Number(item.quantity || 1)) * (Number(item.discount) || 0.2)) /
      100,
    0
  );

  const commissionFee = totalPrice > 0 ? 9.76 : 0;
  const finalAmount = (totalPrice - totalDiscount + commissionFee).toFixed(2);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
        Checkout
      </Typography>

      {cart.length === 0 ? (
        <Box
          sx={{
            height: '70vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
          }}
        >
          <Typography variant="h5" sx={{ mb: 2, color: 'text.secondary', fontWeight: 500 }}>
            🛒 Your cart is empty!
          </Typography>

          <Typography variant="body1" sx={{ mb: 3 }}>
            Looks like you haven't added anything yet.
          </Typography>

          <Button
            variant="contained"
            color="warning"
            sx={{ borderRadius: 2, px: 4 }}
            onClick={() => router.push('/products')}
          >
            Shop Now
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            {cart.map((item) => (
              <Card
                key={item.id}
                sx={{ display: 'flex', alignItems: 'center', mb: 2, p: 1.5 }}
              >
                <CardMedia
                  component="img"
                  image={getProductImage(item?.images) || '/images/default.jpg'}
                  alt={item.name}
                  sx={{ width: 120, height: 120, borderRadius: 2, objectFit: 'cover', mr: 2 }}
                />
                <CardContent sx={{ flex: 1 }}>
                  <Typography variant="h6">{item.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Category:{' '}
                    {typeof item.category === 'object'
                      ? item.category.name
                      : item.category}
                  </Typography>

                  <Typography sx={{ color: 'green', fontWeight: 'bold' }}>
                    ${(item.price - (item.price * (item.discount || 0)) / 100).toFixed(2)} ×{' '}
                    {item.quantity}
                  </Typography>

                  <Typography sx={{ fontWeight: 'bold' }}>
                    Total: $
                    {(
                      (item.price - (item.price * (item.discount || 0)) / 100) *
                      item.quantity
                    ).toFixed(2)}
                  </Typography>

                  <Typography variant="body2" sx={{ textDecoration: 'line-through', color: 'gray' }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </Typography>

                  {item.discount && (
                    <Typography variant="body2" color="red">
                      {item.discount}% OFF
                    </Typography>
                  )}
                </CardContent>

                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    alignItems: 'flex-start',
                    ml: 1,
                  }}
                >
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => handleRemove(item.id)}
                    >
                      Remove
                    </Button>

                    <Button
                      variant="outlined"
                      color="success"
                      onClick={() => handleBuyNow(item.id)}
                    >
                      Buy This
                    </Button>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Button
                      variant="contained"
                      color="warning"
                      size="small"
                      onClick={() => handleDecreaseQty(item.id)}
                    >
                      -
                    </Button>

                    <Typography variant="h6" sx={{ minWidth: 30, textAlign: 'center' }}>
                      {item.quantity}
                    </Typography>

                    <Button
                      variant="contained"
                      color="warning"
                      size="small"
                      onClick={() => handleIncreaseQty(item.id)}
                    >
                      +
                    </Button>
                  </Box>
                </Box>
              </Card>
            ))}

            <Button
              variant="contained"
              color="error"
              sx={{ mt: 2 }}
              onClick={handleClearCart}
            >
              Clear Cart
            </Button>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Bill Summary
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Item Total</Typography>
                <Typography>${totalPrice.toFixed(2)}</Typography>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Total Discount</Typography>
                <Typography sx={{ color: 'green' }}>- ${totalDiscount.toFixed(2)}</Typography>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Delivery Fee</Typography>
                <Typography sx={{ color: 'green' }}>FREE</Typography>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Platform Fee</Typography>
                <Typography>{commissionFee.toFixed(2)}</Typography>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6">Amount to Pay</Typography>
                <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'green' }}>
                  ${finalAmount}
                </Typography>
              </Box>

              <Button
                fullWidth
                variant="contained"
                color="success"
                sx={{ borderRadius: 2, fontWeight: 'bold' }}
                onClick={handlePayment}
              >
                Proceed to Payment
              </Button>

              <Typography
                variant="body2"
                sx={{
                  mt: 2,
                  textAlign: 'center',
                  bgcolor: '#e7f8e2',
                  borderRadius: 2,
                  py: 1,
                  color: 'green',
                }}
              >
                🎉 You saved ${totalDiscount.toFixed(2)} on this order!
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      )}
    </Box>
  );
};

export default CheckoutPage;
