import Link from 'next/link';
import { Swords } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <div className="p-2 bg-primary text-primary-foreground rounded-lg group-hover:bg-primary/90 transition-colors">
        <Swords className="h-6 w-6" />
      </div>
      <span className="font-headline font-bold text-xl tracking-tighter text-primary">
        La Ira del Nahuel
      </span>
    </Link>
  );
}
