import type { Product } from '@/lib/data';
import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const isAvailable = product.stock > 0;

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/productos/${product.id}`}>
          <div className="aspect-video relative w-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
              data-ai-hint={product.dataAiHint}
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <h3 className="font-headline font-semibold text-lg">
            <Link href={`/productos/${product.id}`}>{product.name}</Link>
        </h3>
        <Badge variant="secondary" className="mt-2">{product.edition}</Badge>
      </CardContent>
      <CardFooter className="flex justify-between items-center p-4 pt-0">
        <p className="font-bold text-xl text-primary">
          ${product.price.toLocaleString('es-CL')}
        </p>
         <Button asChild variant="ghost" size="sm">
          <Link href={`/productos/${product.id}`}>
            <Eye className="mr-2 h-4 w-4" /> Ver
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
