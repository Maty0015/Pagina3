import type { SingleCard } from '@/lib/data';
import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye } from 'lucide-react';

interface SingleCardProps {
  card: SingleCard;
}

export function SingleCard({ card }: SingleCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/cartas/${card.id}`} target="_blank" rel="noopener noreferrer">
          <div className="aspect-[400/560] relative w-full">
            <Image
              src={card.image}
              alt={card.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
              data-ai-hint={card.aiHint}
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <h3 className="font-headline font-semibold text-lg truncate">
          <Link href={`/cartas/${card.id}`} target="_blank" rel="noopener noreferrer">
            {card.name}
          </Link>
        </h3>
        <div className="flex items-center gap-2 mt-2">
          <Badge variant="secondary">{card.edition}</Badge>
          <Badge variant={card.rarity === 'Ultra Real' ? 'default' : 'outline'}>{card.rarity}</Badge>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center p-4 pt-0">
        <p className="font-bold text-xl text-primary">
          ${card.price.toLocaleString('es-CL')}
        </p>
        <Button asChild variant="ghost" size="sm">
          <Link href={`/cartas/${card.id}`} target="_blank" rel="noopener noreferrer">
            <Eye className="mr-2 h-4 w-4" /> Ver
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
