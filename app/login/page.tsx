'use client';

import React, { useState } from 'react';
import {
  Box,
  Card,
  Avatar,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  CircularProgress,
  useMediaQuery,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import toast from 'react-hot-toast';
import { useForm, SubmitHandler } from 'react-hook-form';
import api from '@/app/utils/axios';
import loginBg from '../../public/bg.webp';
import { useRouter } from 'next/navigation';
import { LoginForm } from '../Type/Type';


const LoginPage: React.FC = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const isMobile = useMediaQuery('(max-width: 900px)');

  const onSubmit: SubmitHandler<LoginForm> = async (data) => {
    setLoading(true);

    try {
      const res = await api.post('/auth/login?isCustomer=true', {
        identifier: data.email,
        password: data.password,
      });

      if (res.data.success) {
        localStorage.setItem('token', res.data.data.token);

        toast.success(res.data.message);
        router.push('/dashboard');

        console.log('token is :', res.data.data.token);
      } else {
        toast.error(res.data.error || 'Login failed');
      }
    } catch (err) {
      console.error('Error while login:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        bgcolor: 'background.default',
        backgroundImage: `url(${loginBg.src})`,
        backgroundSize: 'cover',
        position: 'relative',
      }}
    >
      {!isMobile && (
        <Box
          sx={{
            flex: 1,
            position: 'relative',
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'flex-end',
            color: 'white',
            p: 3,
            zIndex: 1,
          }}
        >
          <Box sx={{ position: 'relative', zIndex: 1, p: 4 }}>
            <Typography variant="h4" gutterBottom>
              Welcome to ShopEase
            </Typography>
            <Typography variant="body1">
              Discover amazing products, great deals, and seamless shopping – all
              in one place.
            </Typography>
          </Box>
        </Box>
      )}

      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 3,
        }}
      >
        <Card sx={{ maxWidth: 350, width: '100%', p: 3 }}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Avatar
              sx={{
                width: 60,
                height: 60,
                mx: 'auto',
                mb: 2,
                bgcolor: 'primary.main',
              }}
            >
              <PersonIcon fontSize="large" />
            </Avatar>

            <Typography variant="h5" fontWeight="bold">
              Discover Products You Love
            </Typography>
          </Box>

          {/* FORM */}
          <form onSubmit={handleSubmit(onSubmit)}>
            <TextField
              fullWidth
              label="Email Id / Mobile No"
              margin="normal"
              {...register('email', {
                required: 'Email or Mobile is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Please enter a valid email address',
                },
              })}
              error={!!errors.email}
              helperText={errors.email?.message}
            />

            <TextField
              fullWidth
              label="Password"
              margin="normal"
              type={showPassword ? 'text' : 'password'}
              {...register('password', {
                required: 'Password is required',
                pattern: {
                  value: /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/,
                  message:
                    'Password must be at least 8 characters, include 1 uppercase and 1 special char',
                },
              })}
              error={!!errors.password}
              helperText={errors.password?.message}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword((prev) => !prev)}>
                      {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              fullWidth
              variant="contained"
              type="submit"
              disabled={loading}
              sx={{ mt: 3, mb: 2, py: 1.5 }}
            >
              {loading ? <CircularProgress size={24} /> : 'Sign In'}
            </Button>
          </form>
        </Card>
      </Box>
    </Box>
  );
};

export default LoginPage;
