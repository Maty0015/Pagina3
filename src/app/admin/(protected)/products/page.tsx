'use client';

import { useDataStore } from '@/hooks/use-data-store';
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
import { useRouter } from 'next/navigation';


export default function AdminProductsPage() {
  const { products, removeProduct } = useDataStore();
  const { toast } = useToast();
  const router = useRouter();


  const handleDeleteProduct = (id: string) => {
    const productToDelete = products.find((p) => p.id === id);
    if(productToDelete){
        removeProduct(id);
        toast({ title: 'Producto eliminado', description: productToDelete.name });
    }
  };

  return (
    <div>
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-headline text-4xl font-bold text-primary">
            Gestionar Productos
          </h1>
          <p className="mt-2 text-muted-foreground">
            Añade, edita o elimina los productos sellados de tu tienda.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/products/new">Agregar Producto</Link>
        </Button>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Productos</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Imagen</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Edición</TableHead>
                <TableHead>Precio</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                     <div className='relative w-20 h-14'>
                        <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="80px"
                        className="rounded-md object-cover"
                        />
                     </div>
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.edition}</TableCell>
                  <TableCell>${product.price.toLocaleString('es-CL')}</TableCell>
                  <TableCell>{product.stock}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/admin/products/edit/${product.id}`}>
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Editar</span>
                      </Link>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteProduct(product.id)}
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
