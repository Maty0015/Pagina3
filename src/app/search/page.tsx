'use client';

import { useSearchParams } from 'next/navigation';
import { useDataStore } from '@/hooks/use-data-store';
import { ProductCard } from '@/components/shared/product-card';
import { SingleCard } from '@/components/shared/single-card';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const { allItems } = useDataStore();
  const query = searchParams.get('q');

  if (!query) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-2xl font-bold">Realiza una búsqueda</h1>
        <p className="text-muted-foreground mt-2">
          Ingresa un término en la barra de búsqueda superior para encontrar productos o cartas.
        </p>
      </div>
    );
  }

  const filteredItems = allItems.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  const products = filteredItems.filter((item) => item.type === 'product');
  const singles = filteredItems.filter((item) => item.type === 'single');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Resultados de Búsqueda
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Mostrando resultados para: <span className="font-bold">"{query}"</span>
        </p>
      </header>

      {filteredItems.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground text-xl">
            No se encontraron resultados para tu búsqueda.
          </p>
        </div>
      ) : (
        <>
          {products.length > 0 && (
            <section className="mb-12">
              <h2 className="font-headline text-3xl font-bold mb-6">
                Productos Encontrados
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product as any} />
                ))}
              </div>
            </section>
          )}
          {singles.length > 0 && (
            <section>
              <h2 className="font-headline text-3xl font-bold mb-6">
                Singles Encontradas
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {singles.map((card) => (
                  <SingleCard key={card.id} card={card as any} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
