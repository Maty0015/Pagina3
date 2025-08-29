import Link from 'next/link';
import Image from 'next/image';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <Image src="/logo.png" alt="La Ira del Nahuel Logo" width={200} height={50} className="object-contain h-10 w-auto" />
    </Link>
  );
}
