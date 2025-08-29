import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, MapPin, Instagram, Youtube, Facebook } from 'lucide-react';
import Link from 'next/link';

const socialLinks = [
  {
    name: 'Instagram',
    icon: Instagram,
    url: 'https://instagram.com',
    handle: '@nahueltcg',
  },
  {
    name: 'Facebook',
    icon: Facebook,
    url: 'https://facebook.com',
    handle: 'Nahuel TCG Store',
  },
  {
    name: 'Youtube',
    icon: Youtube,
    url: 'https://youtube.com',
    handle: 'Canal Nahuel TCG',
  },
];

export default function ProfilePage() {
  return (
    <div className="container mx-auto px-4 py-12">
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
            <p className="text-lg">
              Av. Siempre Viva 742,
              <br />
              Concepción, Chile.
            </p>
            <div className="mt-4 rounded-lg overflow-hidden h-64 bg-muted flex items-center justify-center">
              <p className="text-muted-foreground">[Mapa de Google Maps aquí]</p>
            </div>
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
            <div className="flex justify-between">
              <span>Lunes a Viernes:</span>
              <span className="font-medium">11:00 - 19:00 hrs.</span>
            </div>
            <div className="flex justify-between">
              <span>Sábado:</span>
              <span className="font-medium">11:00 - 15:00 hrs.</span>
            </div>
            <div className="flex justify-between">
              <span>Domingo:</span>
              <span className="font-medium">Cerrado</span>
            </div>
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
          {socialLinks.map((social) => (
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
    </div>
  );
}
