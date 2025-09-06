'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// This page's purpose is to redirect to the dashboard.
export default function AdminRootPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/admin/dashboard');
  }, [router]);
  return null;
}
