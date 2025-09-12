'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardHeader } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { useDataStore } from '@/hooks/use-data-store';

export default function CategoriesPage() {
  const { categories } = useDataStore();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Categorías de Formatos
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Explora los productos por tu formato de juego preferido.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category) => (
          <Link
            href={`/categorias/${category.slug}`}
            key={category.id}
            className="group block"
          >
            <Card className="overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
              <CardHeader className="p-0 relative">
                <div className="aspect-video w-full relative">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={category.dataAiHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 p-6">
                  <h2 className="font-headline text-2xl font-bold text-white">
                    {category.name}
                  </h2>
                </div>
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-x-4 group-hover:translate-x-0">
                  <ArrowRight className="h-5 w-5" />
                </div>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
