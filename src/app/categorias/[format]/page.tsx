'use client';

import { use } from 'react';
import { notFound } from 'next/navigation';
import { useDataStore } from '@/hooks/use-data-store';
import { ProductCard } from '@/components/shared/product-card';
import { SingleCard } from '@/components/shared/single-card';

export default function FormatPage({
  params,
}: {
  params: { format: string };
}) {
  const resolvedParams = use(params);
  const { categories, cards, products } = useDataStore();
  const category = categories.find((c) => c.slug === resolvedParams.format);

  const filteredCards = cards.filter((card) => card.format === resolvedParams.format);
  const filteredProducts = products.filter((product) => product.format === resolvedParams.format);

  if (!category) {
    // A better approach would be to check this at a higher level or redirect.
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-2xl font-bold">Categoría no encontrada</h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          {category.name}
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Artículos disponibles para el formato {category.name}.
        </p>
      </header>

      {filteredProducts.length === 0 && filteredCards.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground text-xl">
            No hay artículos disponibles para este formato en este momento.
          </p>
        </div>
      ) : (
        <div className="space-y-12">
          {filteredProducts.length > 0 && (
            <section>
              <h2 className="font-headline text-3xl font-bold mb-6">
                Productos Sellados
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}
          {filteredCards.length > 0 && (
            <section>
              <h2 className="font-headline text-3xl font-bold mb-6">
                Singles
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {filteredCards.map((card) => (
                  <SingleCard key={card.id} card={card} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
