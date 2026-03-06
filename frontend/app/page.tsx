'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import Link from 'next/link';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated, isLoading, setUser } = useAuthStore();

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('accessToken');
    const userId = localStorage.getItem('userId');
    
    if (token && userId) {
      // User is logged in, redirect to subjects
      router.push('/subjects');
    } else {
      // Not logged in, stop loading
      setUser(null);
    }
  }, [router, setUser]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Welcome to LMS
          </h1>
          <p className="text-xl text-gray-600">
            Your personalized learning platform
          </p>
        </div>

        <div className="max-w-md mx-auto space-y-4">
          <Link
            href="/auth/login"
            className="block w-full bg-blue-600 text-white py-3 px-6 rounded-lg text-center font-semibold hover:bg-blue-700 transition"
          >
            Login
          </Link>
          
          <Link
            href="/auth/register"
            className="block w-full bg-white text-blue-600 border-2 border-blue-600 py-3 px-6 rounded-lg text-center font-semibold hover:bg-blue-50 transition"
          >
            Register
          </Link>
        </div>
      </div>
    </main>
  );
}
