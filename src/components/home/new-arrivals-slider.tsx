'use client';

import type { Product, SingleCard } from '@/lib/data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { SingleCard as SingleCardComponent } from '../shared/single-card';
import { ProductCard } from '../shared/product-card';

interface NewArrivalsSliderProps {
  items: (Product | SingleCard)[];
}

export function NewArrivalsSlider({ items }: NewArrivalsSliderProps) {
  return (
    <Carousel
      opts={{
        align: 'start',
        loop: true,
      }}
      className="w-full max-w-6xl mx-auto"
    >
      <CarouselContent>
        {items.map((item) => (
          <CarouselItem key={item.id} className="sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
            <div className="p-1 h-full">
              {item.type === 'single' ? (
                <SingleCardComponent card={item} />
              ) : (
                <ProductCard product={item} />
              )}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:flex" />
      <CarouselNext className="hidden sm:flex" />
    </Carousel>
  );
}
