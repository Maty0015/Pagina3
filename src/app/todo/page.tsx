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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useDataStore } from '@/hooks/use-data-store';

export default function EverythingPage() {
  const [formatFilter, setFormatFilter] = useState('todos');
  const [activeTab, setActiveTab] = useState('todo');
  const { allItems, categories } = useDataStore();

  const filteredItems =
    formatFilter === 'todos'
      ? allItems
      : allItems.filter((item) => item.format === formatFilter);

  const products = filteredItems.filter((item) => item.type === 'product');
  const singles = filteredItems.filter((item) => item.type === 'single');
  
  const itemsToShow = () => {
    switch (activeTab) {
      case 'productos':
        return products;
      case 'singles':
        return singles;
      default:
        return filteredItems;
    }
  }
  
  const currentItems = itemsToShow();
  const currentProducts = currentItems.filter(item => item.type === 'product');
  const currentSingles = currentItems.filter(item => item.type === 'single');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Catálogo Completo
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Filtra y encuentra lo que buscas.
        </p>
      </header>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="flex justify-between items-center mb-8">
          <TabsList>
            <TabsTrigger value="todo">Todo</TabsTrigger>
            <TabsTrigger value="productos">Productos</TabsTrigger>
            <TabsTrigger value="singles">Singles</TabsTrigger>
          </TabsList>

          <div className="w-full max-w-xs">
             <Select value={formatFilter} onValueChange={setFormatFilter}>
                <SelectTrigger>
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
        </div>

        <TabsContent value="todo">
          {currentProducts.length > 0 && (
            <section className="mb-12">
              <h2 className="font-headline text-3xl font-bold mb-6">
                Productos Sellados
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {currentProducts.map((product) => (
                  <ProductCard key={product.id} product={product as any} />
                ))}
              </div>
            </section>
          )}
           {currentSingles.length > 0 && (
            <section>
              <h2 className="font-headline text-3xl font-bold mb-6">Singles</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {currentSingles.map((card) => (
                  <SingleCard key={card.id} card={card as any} />
                ))}
              </div>
            </section>
          )}
        </TabsContent>
        <TabsContent value="productos">
           {currentProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {currentProducts.map((product) => (
                <ProductCard key={product.id} product={product as any} />
                ))}
            </div>
            ) : (
                 <div className="text-center py-16 border-2 border-dashed rounded-lg">
                    <p className="text-muted-foreground text-xl">
                        No se encontraron productos con los filtros seleccionados.
                    </p>
                </div>
            )}
        </TabsContent>
        <TabsContent value="singles">
             {currentSingles.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {currentSingles.map((card) => (
                    <SingleCard key={card.id} card={card as any} />
                    ))}
                </div>
             ) : (
                <div className="text-center py-16 border-2 border-dashed rounded-lg">
                    <p className="text-muted-foreground text-xl">
                        No se encontraron singles con los filtros seleccionados.
                    </p>
                </div>
             )}
        </TabsContent>
      </Tabs>
      
       {currentItems.length === 0 && activeTab === 'todo' && (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground text-xl">
            No se encontraron items para el filtro seleccionado.
          </p>
        </div>
      )}
    </div>
  );
}
