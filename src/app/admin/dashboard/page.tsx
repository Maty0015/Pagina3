import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, List, Tag, Box, Store } from 'lucide-react';
import Link from 'next/link';

const adminActions = [
  {
    title: 'Agregar Producto',
    description: 'Añade un nuevo producto sellado a la tienda.',
    icon: Box,
    href: '/admin/products/new',
  },
  {
    title: 'Ver Productos',
    description: 'Edita o elimina productos existentes.',
    icon: List,
    href: '/admin/products',
  },
  {
    title: 'Agregar Carta',
    description: 'Añade una nueva single a la tienda.',
    icon: PlusCircle,
    href: '/admin/cards/new',
  },
  {
    title: 'Ver Cartas',
    description: 'Edita o elimina singles existentes.',
    icon: List,
    href: '/admin/cards',
  },
  {
    title: 'Gestionar Categorías',
    description: 'Crea o edita las categorías de formatos.',
    icon: Tag,
    href: '/admin/categories',
  },
   {
    title: 'Gestionar Perfil',
    description: 'Edita la información de la tienda (dirección, horario).',
    icon: Store,
    href: '/admin/profile',
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          Panel de Administración
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Gestiona el contenido de tu tienda.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {adminActions.map((action) => (
          <Card
            key={action.title}
            className="flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
          >
            <CardHeader className="flex-row items-center gap-4 space-y-0 pb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <action.icon className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="font-headline text-xl">
                {action.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground">{action.description}</p>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <Link href={action.href}>Ir</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
