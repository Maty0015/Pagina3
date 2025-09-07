'use client';

import type { Product } from '@/lib/data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { ProductCard } from '../shared/product-card';

interface NewArrivalsSliderProps {
  items: Product[];
}

export function NewArrivalsSlider({ items }: NewArrivalsSliderProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground text-xl">
            No hay productos destacados en este momento.
          </p>
        </div>
    )
  }
  return (
    <Carousel
      opts={{
        align: 'start',
        loop: items.length > 3,
      }}
      className="w-full"
    >
      <CarouselContent>
        {items.map((item) => (
          <CarouselItem key={item.id} className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
            <div className="p-1 h-full">
              <ProductCard product={item} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="-left-4" />
      <CarouselNext className="-right-4" />
    </Carousel>
  );
}
