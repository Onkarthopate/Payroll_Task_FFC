'use client';

import { lazy, ReactNode, Suspense } from 'react';
import EmotionCacheProvider from './EmotionCacheProvider';
import { CssBaseline, ThemeProvider } from '@mui/material';
import theme from './theme';
import { Toaster } from 'react-hot-toast';
import { Box } from '@mui/system';
import { usePathname } from 'next/navigation';
import ProtectedRoute from './components/ProtectedRoute';
import { Provider } from 'react-redux';
import store from './redux/features/store';

const Navbar = lazy(() => import('./components/Navbar'));

export default function RootLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const hideNavbar = pathname === '/login' || pathname === '/';

  return (
    <html lang="en">
      <body>
        <ProtectedRoute>
          <EmotionCacheProvider>
            <ThemeProvider theme={theme}>
              <Provider store={store}>
                <CssBaseline />
                {!hideNavbar && (
                  <Suspense fallback={<div>Loading Navbar...</div>}>
                    <Navbar />
                  </Suspense>
                )}
                <Box sx={{ mt: !hideNavbar ? 2 : 0 }}>
                  {children}
                </Box>

                <Toaster position="top-right" reverseOrder={false} />
              </Provider>
            </ThemeProvider>
          </EmotionCacheProvider>
        </ProtectedRoute>
      </body>
    </html>
  );
}
