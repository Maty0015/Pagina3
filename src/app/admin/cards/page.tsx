'use client';

import { useState, useEffect } from 'react';
import { cards as initialCards, SingleCard } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Trash2, Edit } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';

export default function AdminCardsPage() {
  const [cards, setCards] = useState<SingleCard[]>([]);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    // This will force a re-fetch of data on page load/re-focus
    // to get the latest version from our "database" (the JSON file)
    const freshCards = require('@/lib/data').cards;
    setCards(freshCards);
  }, []);

  const handleDeleteCard = (id: string) => {
    const cardToDelete = cards.find((c) => c.id === id);
    // In a real app, this would be an API call.
    // For this prototype, we'll filter the array and "lose" the data on refresh
    // unless we write it back to the source, which we can't do in this environment.
    const updatedCards = cards.filter((p) => p.id !== id);
    // This is a mock of updating the data source.
    require('@/lib/data').cards = updatedCards; 
    setCards(updatedCards);
    toast({ title: 'Carta eliminada', description: cardToDelete?.name });
    router.refresh();
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-headline text-4xl font-bold text-primary">
            Gestionar Singles
          </h1>
          <p className="mt-2 text-muted-foreground">
            Añade, edita o elimina las cartas (singles) de tu tienda.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/cards/new">Agregar Carta</Link>
        </Button>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Cartas</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Imagen</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Rareza</TableHead>
                <TableHead>Precio</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cards.map((card) => (
                <TableRow key={card.id}>
                  <TableCell>
                    <Image
                      src={card.image}
                      alt={card.name}
                      width={40}
                      height={56}
                      className="rounded-sm object-cover"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{card.name}</TableCell>
                   <TableCell>
                    <Badge variant={card.rarity === 'Ultra Real' ? 'default' : 'outline'}>{card.rarity}</Badge>
                  </TableCell>
                  <TableCell>${card.price.toLocaleString('es-CL')}</TableCell>
                  <TableCell>{card.stock}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" disabled>
                      <Edit className="h-4 w-4" />
                      <span className="sr-only">Editar</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteCard(card.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Eliminar</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
