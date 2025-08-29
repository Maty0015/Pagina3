import { NewArrivalsSlider } from '@/components/home/new-arrivals-slider';
import { Button } from '@/components/ui/button';
import { newArrivals } from '@/lib/data';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center py-16 md:py-24">
        <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary tracking-tighter">
          La Ira del Nahuel
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Tu tienda especialista en Mitos y Leyendas TCG en Concepción. Encuentra
          las últimas ediciones, singles y todo lo que necesitas para tus mazos.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg" className="font-bold">
            <Link href="/categorias">
              Explorar Categorías <ArrowRight className="ml-2" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="font-bold">
            <Link href="/singles">Ver Todas las Cartas</Link>
          </Button>
        </div>
      </section>

      <section className="py-16">
        <h2 className="font-headline text-3xl font-bold text-center mb-8">
          Nuevos Arribos
        </h2>
        <NewArrivalsSlider items={newArrivals} />
      </section>
    </div>
  );
}
