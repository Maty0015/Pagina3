'use client';

import { use } from 'react';
import { notFound, useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, ShoppingCart, Edit, User } from 'lucide-react';
import Link from 'next/link';
import { useDataStore } from '@/hooks/use-data-store';
import { useAuth } from '@/hooks/use-auth';

export default function CardDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { cards } = useDataStore();
  const { isAuthenticated } = useAuth();
  const card = cards.find((c) => c.id === resolvedParams.id);

  if (!card) {
    // We need to wait for the store to be hydrated
    return null;
  }
  
  const handleEditClick = () => {
    if (isAuthenticated) {
        router.push(`/admin/cards/edit/${card.id}`);
    } else {
        router.push(`/admin?redirect=/admin/cards/edit/${card.id}`);
    }
  }

  const isAvailable = card.stock > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="flex justify-center items-start">
          <Card className="overflow-hidden w-full max-w-sm sticky top-24">
            <div className="aspect-[400/560] relative">
              <Image
                src={card.image}
                alt={card.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain"
                data-ai-hint={card.aiHint}
              />
            </div>
          </Card>
        </div>
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-4xl font-bold text-primary">
                {card.name}
              </CardTitle>
              <CardDescription className="text-lg pt-2">
                Edición: {card.edition}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex gap-2">
                <Badge variant="secondary" className="text-base px-3 py-1">
                  {card.format}
                </Badge>
                <Badge
                  variant={card.rarity === 'Ultra Real' ? 'default' : 'outline'}
                  className="text-base px-3 py-1"
                >
                  {card.rarity}
                </Badge>
              </div>

              <div className="text-5xl font-bold text-primary">
                ${card.price.toLocaleString('es-CL')}
              </div>

              <div className="flex items-center gap-2">
                {isAvailable ? (
                  <CheckCircle className="h-6 w-6 text-green-600" />
                ) : (
                  <XCircle className="h-6 w-6 text-red-600" />
                )}
                <span
                  className={`text-lg font-medium ${
                    isAvailable ? 'text-green-700' : 'text-red-700'
                  }`}
                >
                  {isAvailable ? 'En Stock' : 'Agotado'}
                  {isAvailable && ` (${card.stock} disponibles)`}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                 <Button size="lg" variant="outline" onClick={handleEditClick}>
                    {isAuthenticated ? (
                        <>
                            <Edit className="mr-2 h-5 w-5" />
                            Editar Carta
                        </>
                    ) : (
                        <>
                            <User className="mr-2 h-5 w-5" />
                            Login para Editar
                        </>
                    )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
