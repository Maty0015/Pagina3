'use client';

import { NewArrivalsSlider } from '@/components/home/new-arrivals-slider';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { useDataStore } from '@/hooks/use-data-store';
import { Product, SingleCard } from '@/lib/data';


export default function Home() {
  const { categories, news, products, cards } = useDataStore();
  
  const newArrivals = [...products, ...cards].filter(item => item.featured);

  if(!categories || !newArrivals) return null;

  return (
    <div>
      <section className="text-center py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
        </div>
      </section>

      <section className="py-8 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-headline text-3xl font-bold text-center mb-8">
            Novedades
          </h2>
          <NewArrivalsSlider items={newArrivals} />
        </div>
      </section>
      
      <section className="py-12">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-headline text-3xl font-bold text-center mb-8">
            Noticias
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {news.slice(0, 3).map((post) => (
              <Card key={post.id} className="flex flex-col overflow-hidden">
                <CardHeader className='p-0'>
                  <div className="aspect-video relative w-full">
                      <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                      data-ai-hint={post.dataAiHint}
                      />
                  </div>
                </CardHeader>
                <CardContent className="flex-grow p-4">
                  <CardTitle className="text-xl font-headline">{post.title}</CardTitle>
                  <CardDescription className="text-xs pt-1">{new Date(post.date).toLocaleDateString('es-CL', { year: 'numeric', month: 'long', day: 'numeric' })}</CardDescription>
                  <p className="text-muted-foreground whitespace-pre-wrap mt-3 text-sm">{post.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>


      <section className="py-12 bg-muted/20">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-headline text-3xl font-bold text-center mb-8">
              Categorías Destacadas
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {categories.slice(0,4).map((category) => (
                <Link
                  href={`/categorias/${category.slug}`}
                  key={category.id}
                  className="group block"
                >
                  <Card className="overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                    <CardHeader className="p-0 relative">
                      <div className="aspect-video w-full relative">
                        <Image
                          src={category.image}
                          alt={category.name}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          data-ai-hint={category.dataAiHint}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      </div>
                      <div className="absolute bottom-0 left-0 p-4">
                        <h3 className="font-headline text-xl font-bold text-white">
                          {category.name}
                        </h3>
                      </div>
                      <div className="absolute top-2 right-2 bg-accent text-accent-foreground rounded-full p-2 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
      </section>
    </div>
  );
}
