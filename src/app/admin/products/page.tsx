'use client';

import { useState, useEffect } from 'react';
import { products as initialProducts, Product } from '@/lib/data';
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
  const [products, setProducts] = useState<Product[]>([]);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    const freshProducts = require('@/lib/data').products;
    setProducts(freshProducts);
  }, []);

  const handleDeleteProduct = (id: string) => {
    const productToDelete = products.find((p) => p.id === id);
    const updatedProducts = products.filter((p) => p.id !== id);
    require('@/lib/data').products = updatedProducts;
    setProducts(updatedProducts);
    toast({ title: 'Producto eliminado', description: productToDelete?.name });
    router.refresh();
  };

  return (
    <div className="container mx-auto px-4 py-12">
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
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={60}
                      height={40}
                      className="rounded-md object-cover"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.edition}</TableCell>
                  <TableCell>${product.price.toLocaleString('es-CL')}</TableCell>
                  <TableCell>{product.stock}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" disabled>
                      <Edit className="h-4 w-4" />
                      <span className="sr-only">Editar</span>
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
