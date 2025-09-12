'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, MapPin, Edit } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useDataStore } from '@/hooks/use-data-store';


export default function ProfilePage() {
  const { storeProfile } = useDataStore();
  
  if (!storeProfile) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Sobre Nuestra Tienda
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Conócenos un poco más.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline text-2xl">
              <MapPin className="h-6 w-6 text-primary" />
              Ubicación
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg whitespace-pre-wrap">
              {storeProfile.address}
            </p>
            {storeProfile.mapImage && (
              <div className="mt-4 rounded-lg overflow-hidden h-64 bg-muted flex items-center justify-center relative">
                <Image 
                  src={storeProfile.mapImage}
                  alt="Mapa de la tienda"
                  fill
                  className="object-cover"
                  data-ai-hint="store map"
                />
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline text-2xl">
              <Clock className="h-6 w-6 text-primary" />
              Horario de Atención
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-lg">
            {storeProfile.hours.map(item => (
                 <div className="flex justify-between" key={item.days}>
                    <span>{item.days}:</span>
                    <span className="font-medium">{item.time}</span>
                </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="max-w-5xl mx-auto mt-8">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-center">
            Síguenos en Redes Sociales
          </CardTitle>
        </CardHeader>
        <CardContent className="grid sm:grid-cols-3 gap-4">
          {storeProfile.socialLinks.map((social) => (
            <Button
              key={social.name}
              variant="outline"
              asChild
              className="h-auto py-4"
            >
              <Link href={social.url} target="_blank" rel="noopener noreferrer">
                <div className="flex items-center gap-3">
                  <social.icon className="h-8 w-8 text-primary" />
                  <div>
                    <p className="font-semibold text-base">{social.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {social.handle}
                    </p>
                  </div>
                </div>
              </Link>
            </Button>
          ))}
        </CardContent>
      </Card>
      
       <div className="max-w-5xl mx-auto mt-8 text-center">
         <Button variant="outline" asChild>
           <Link href="/admin/profile">
             <Edit className="mr-2 h-4 w-4" />
             Editar Perfil
           </Link>
         </Button>
      </div>
    </div>
  );
}
