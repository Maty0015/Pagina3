'use client';

import { useState } from 'react';
import { SingleCard } from '@/components/shared/single-card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useDataStore } from '@/hooks/use-data-store';

const rarities = ['Ultra Real', 'Real', 'Promocional', 'Vasallo'];

export default function SinglesPage() {
  const [formatFilter, setFormatFilter] = useState('todos');
  const [rarityFilter, setRarityFilter] = useState('todas');
  const [sortOrder, setSortOrder] = useState('desc');
  const { cards, categories } = useDataStore();

  const filteredAndSortedCards = cards
    .filter((card) => {
      const formatMatch =
        formatFilter === 'todos' || card.format === formatFilter;
      const rarityMatch =
        rarityFilter === 'todas' || card.rarity === rarityFilter;
      return formatMatch && rarityMatch;
    })
    .sort((a, b) => {
      if (sortOrder === 'desc') {
        return b.price - a.price;
      }
      return a.price - b.price;
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Todas las Singles
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Encuentra la carta que necesitas para completar tu mazo.
        </p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 p-4 border rounded-lg bg-card">
        <div>
          <label className="text-sm font-medium">Formato</label>
          <Select value={formatFilter} onValueChange={setFormatFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Filtrar por formato..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.slug}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-sm font-medium">Rareza</label>
          <Select value={rarityFilter} onValueChange={setRarityFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Filtrar por rareza..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todas">Todas</SelectItem>
              {rarities.map((rarity) => (
                <SelectItem key={rarity} value={rarity}>
                  {rarity}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-sm font-medium">Ordenar por Precio</label>
          <Select value={sortOrder} onValueChange={setSortOrder}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="desc">Más caras a más baratas</SelectItem>
              <SelectItem value="asc">Más baratas a más caras</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filteredAndSortedCards.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredAndSortedCards.map((card) => (
            <SingleCard key={card.id} card={card} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground text-xl">
            No se encontraron cartas con los filtros seleccionados.
          </p>
        </div>
      )}
    </div>
  );
}
