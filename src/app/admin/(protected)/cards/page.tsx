'use client';

import { SingleCard } from '@/lib/data';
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
import { useDataStore } from '@/hooks/use-data-store';

export default function AdminCardsPage() {
  const { cards, removeCard } = useDataStore();
  const { toast } = useToast();
  const router = useRouter();


  const handleDeleteCard = (id: string) => {
    const cardToDelete = cards.find((c) => c.id === id);
    if (cardToDelete) {
      removeCard(id);
      toast({ title: 'Carta eliminada', description: cardToDelete.name });
    }
  };

  return (
    <div>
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
                    <div className='relative w-10 h-14'>
                      <Image
                        src={card.image}
                        alt={card.name}
                        fill
                        sizes="40px"
                        className="rounded-sm object-cover"
                      />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{card.name}</TableCell>
                   <TableCell>
                    <Badge variant={card.rarity === 'Ultra Real' ? 'default' : 'outline'}>{card.rarity}</Badge>
                  </TableCell>
                  <TableCell>${card.price.toLocaleString('es-CL')}</TableCell>
                  <TableCell>{card.stock}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/admin/cards/edit/${card.id}`}>
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Editar</span>
                      </Link>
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
