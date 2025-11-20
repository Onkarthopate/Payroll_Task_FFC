'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Box, Typography } from '@mui/material';

const DashboardPage: React.FC = () => {
  const router = useRouter();

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    if (!token) {
      setTimeout(()=>{
      router.push('/login');
      },300)
    }
  }, [router]);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f4f6f8' }}>
      <Box sx={{ p: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Welcome to Your Dashboard!
        </Typography>

        <Typography variant="body1">
          You are now logged in. Here you can view your products, orders, and account info.
        </Typography>
      </Box>
    </Box>
  );
};

export default DashboardPage;
