'use client';

import { useState } from 'react';
import { ProductCard } from '@/components/shared/product-card';
import { SingleCard } from '@/components/shared/single-card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useDataStore } from '@/hooks/use-data-store';

export default function EverythingPage() {
  const [formatFilter, setFormatFilter] = useState('todos');
  const { allItems, categories } = useDataStore();

  const filteredItems =
    formatFilter === 'todos'
      ? allItems
      : allItems.filter((item) => item.format === formatFilter);

  const products = filteredItems.filter((item) => item.type === 'product');
  const singles = filteredItems.filter((item) => item.type === 'single');

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Todo Nuestro Catálogo
        </h1>
        <div className="mt-8 max-w-md mx-auto">
          <Select value={formatFilter} onValueChange={setFormatFilter}>
            <SelectTrigger className="w-full text-lg h-12">
              <SelectValue placeholder="Filtrar por formato..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos los Formatos</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.slug}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </header>

      {products.length > 0 && (
        <section className="mb-12">
          <h2 className="font-headline text-3xl font-bold mb-6">
            Productos Sellados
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
          <h2 className="font-headline text-3xl font-bold mb-6">Singles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {singles.map((card) => (
              <SingleCard key={card.id} card={card as any} />
            ))}
          </div>
        </section>
      )}

      {filteredItems.length === 0 && (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground text-xl">
            No se encontraron items para el filtro seleccionado.
          </p>
        </div>
      )}
    </div>
  );
}
