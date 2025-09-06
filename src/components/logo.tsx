'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useDataStore } from '@/hooks/use-data-store';

interface LogoProps {
    logoUrl?: string;
}

export function Logo({ logoUrl }: LogoProps) {
  const { storeProfile } = useDataStore();
  const finalLogoUrl = logoUrl || storeProfile?.logo || '/logo.png';
  
  if (!storeProfile) return null;

  return (
    <Link href="/" className="flex items-center gap-2 group">
      <Image src={finalLogoUrl} alt="La Ira del Nahuel Logo" width={200} height={53} className="object-contain h-14 w-auto" />
    </Link>
  );
}
