'use client';

import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Badge, IconButton } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../redux/features/cartSlice';
import type { RootState } from '../redux/features/store';

const Navbar: React.FC = () => {
  const router = useRouter();

  const cartCount = useSelector((state: RootState) => selectCartCount(state));

  const handleLogout = () => {
    localStorage.removeItem('token');
    toast.success('Signed out successfully');
    router.push('/login');
  };

  return (
    <AppBar position="static" sx={{ bgcolor: 'primary.main' }}>
      <Toolbar>
        <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          ShopEase
        </Typography>

        <Box sx={{ padding: '4px' }}>
          <Button
            color="inherit"
            sx={{
              textTransform: 'none',
              ":hover": { textDecoration: 'underline' }
            }}
            onClick={() => router.push('/dashboard')}
          >
            Home
          </Button>

          <Button
            color="inherit"
            sx={{
              textTransform: 'none',
              ":hover": { textDecoration: 'underline' }
            }}
            onClick={() => router.push('/categories')}
          >
            Categories
          </Button>

          <Button
            color="inherit"
            sx={{
              textTransform: 'none',
              ":hover": { textDecoration: 'underline' }
            }}
            onClick={() => router.push('/products')}
          >
            Products
          </Button>
          

          <IconButton
            color="inherit"
            onClick={() => router.push('/cart')}
            sx={{ mr: 1 }}
          >
            <Badge badgeContent={cartCount} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>

          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
