'use client';

import { useState, useEffect } from 'react';
import { categories as initialCategories, Category } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Trash2, Edit, PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';


export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategorySlug, setNewCategorySlug] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string>('');
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    const freshCategories = require('@/lib/data').categories;
    setCategories(freshCategories);
  }, []);


  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        setImagePreview(dataUrl);
        setImageDataUrl(dataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddCategory = () => {
    if (newCategoryName.trim() && newCategorySlug.trim()) {
      const newCategory: Category = {
        id: `cat-${Date.now()}`,
        name: newCategoryName,
        slug: newCategorySlug,
        image: imageDataUrl || `https://picsum.photos/500/300?random=${Date.now()}`,
        aiHint: 'new category',
      };
      const updatedCategories = [...categories, newCategory];
      require('@/lib/data').categories = updatedCategories;
      setCategories(updatedCategories);
      setNewCategoryName('');
      setNewCategorySlug('');
      setImageDataUrl('');
      setImagePreview(null);
      toast({ title: 'Categoría agregada', description: newCategory.name });
      router.refresh();

    } else {
      toast({
        title: 'Error',
        description: 'El nombre y el slug no pueden estar vacíos.',
        variant: 'destructive',
      });
    }
  };

  const handleDeleteCategory = (id: string) => {
    const categoryToDelete = categories.find((cat) => cat.id === id);
    const updatedCategories = categories.filter((cat) => cat.id !== id);
    require('@/lib/data').categories = updatedCategories;
    setCategories(updatedCategories);
    toast({ title: 'Categoría eliminada', description: categoryToDelete?.name });
    router.refresh();
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-8">
        <h1 className="font-headline text-4xl font-bold text-primary">
          Gestionar Categorías
        </h1>
        <p className="mt-2 text-muted-foreground">
          Añade, edita o elimina las categorías de formatos de tu tienda.
        </p>
      </header>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PlusCircle className="h-5 w-5" />
            Agregar Nueva Categoría
          </CardTitle>
          <CardDescription>
            Crea una nueva categoría para tus productos y cartas.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              placeholder="Nombre de la categoría (e.g., Formato Imperio)"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
            />
            <Input
              placeholder="Slug (e.g., imperio)"
              value={newCategorySlug}
              onChange={(e) => setNewCategorySlug(e.target.value)}
            />
          </div>
           <div className="grid gap-2">
                <Label htmlFor="image">Imagen de la Categoría</Label>
                <Input id="image" type="file" onChange={handleImageChange} accept="image/*" />
                {imagePreview && (
                  <div className="mt-4 relative aspect-video w-full max-w-sm">
                    <Image src={imagePreview} alt="Vista previa de la categoría" fill className="object-cover rounded-md" />
                  </div>
                )}
            </div>
          <Button onClick={handleAddCategory}>Agregar Categoría</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Categorías Existentes</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Slug</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.map((category) => (
                <TableRow key={category.id}>
                  <TableCell className="font-medium">{category.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {category.slug}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" disabled>
                      <Edit className="h-4 w-4" />
                      <span className="sr-only">Editar</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteCategory(category.id)}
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
