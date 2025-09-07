'use client';

import { useState } from 'react';
import { ProductCard } from '@/components/shared/product-card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useDataStore } from '@/hooks/use-data-store';

export default function ProductsPage() {
  const [filter, setFilter] = useState('todos');
  const { products, categories } = useDataStore();

  const filteredProducts =
    filter === 'todos'
      ? products
      : products.filter((p) => p.format === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-center text-primary">
          Productos Sellados
        </h1>
        <div className="mt-8 max-w-md mx-auto">
          <Select value={filter} onValueChange={setFilter}>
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

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground text-xl">
            No hay productos para el filtro seleccionado.
          </p>
        </div>
      )}
    </div>
  );
}
