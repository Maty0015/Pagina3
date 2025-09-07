'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Category } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Label } from '@/components/ui/label';
import { useDataStore } from '@/hooks/use-data-store';

export default function EditCategoryPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;
  const { categories, updateCategory } = useDataStore();

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string>('');
  const [category, setCategory] = useState<Category | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (id && categories.length > 0) {
      const existingCategory = categories.find((c) => c.id === id);
      if (existingCategory) {
        setCategory(existingCategory);
        setName(existingCategory.name);
        setSlug(existingCategory.slug);
        setImageDataUrl(existingCategory.image);
      }
    }
  }, [id, categories]);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!category) return;

    if (name.trim() && slug.trim()) {
      const updatedCategory: Category = {
        ...category,
        name,
        slug,
        image: imageDataUrl,
      };
      updateCategory(updatedCategory);
      toast({ title: 'Categoría actualizada', description: updatedCategory.name });
      router.push('/admin/categories');
    } else {
      toast({
        title: 'Error',
        description: 'El nombre y el slug no pueden estar vacíos.',
        variant: 'destructive',
      });
    }
  };

  if (!category) {
    return <div>Cargando...</div>;
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Editar Categoría</CardTitle>
        <CardDescription>
          Modifica los detalles de la categoría.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-6">
          <div className="grid gap-2">
            <Label htmlFor="name">Nombre de la Categoría</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="slug">Slug</Label>
            <Input
              id="slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="image">Imagen de la Categoría</Label>
            <Input
              id="image"
              type="file"
              onChange={handleImageChange}
              accept="image/*"
            />
            {(imagePreview || imageDataUrl) && (
              <div className="mt-4 relative aspect-video w-full max-w-sm">
                <Image
                  src={imagePreview || imageDataUrl}
                  alt="Vista previa de la categoría"
                  fill
                  className="object-cover rounded-md"
                />
              </div>
            )}
          </div>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              Cancelar
            </Button>
            <Button type="submit">Guardar Cambios</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
