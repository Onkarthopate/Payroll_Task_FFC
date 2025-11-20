'use client';

import { useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface ProtectedRouteProps {
  children: ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();

  useEffect(() => {
    const token =
      typeof window !== 'undefined' ? localStorage.getItem('token') : null;

    if (!token) {
      // router.replace('/login');
      setTimeout(()=>{
      router.replace('/login');
      },100)
    }
  }, [router]);

  return <>{children}</>;
}
