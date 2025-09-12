'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Upload } from 'lucide-react';
import Image from 'next/image';
import { useDataStore } from '@/hooks/use-data-store';
import { Switch } from '@/components/ui/switch';
import type { Product } from '@/lib/data';

export default function NewProductPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { addProduct, categories } = useDataStore();
  const [name, setName] = useState('');
  const [edition, setEdition] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [format, setFormat] = useState('');
  const [description, setDescription] = useState('');
  const [featured, setFeatured] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string>('');


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct: Omit<Product, 'id' | 'gallery'> = {
      name,
      type: 'product',
      format,
      price: Number(price),
      stock: Number(stock),
      image: imageDataUrl || 'https://picsum.photos/600/400?random=' + Date.now(),
      description,
      edition,
      dataAiHint: 'new product',
      featured,
    };

    await addProduct(newProduct);

    toast({
      title: 'Producto creado',
      description: `El producto "${name}" ha sido agregado a la base de datos.`,
    });
    router.push('/admin/products');
  };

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

  return (
    <div>
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">
            Agregar Nuevo Producto
          </CardTitle>
          <CardDescription>
            Completa los detalles del producto sellado.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor="name">Nombre del Producto</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edition">Edición</Label>
                <Input
                  id="edition"
                  value={edition}
                  onChange={(e) => setEdition(e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="format">Formato</Label>
                <Select onValueChange={setFormat} value={format} required>
                  <SelectTrigger id="format">
                    <SelectValue placeholder="Selecciona un formato" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.slug}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="price">Precio</Label>
                <Input
                  id="price"
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                  placeholder="CLP"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="stock">Stock</Label>
                <Input
                  id="stock"
                  type="number"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Descripción</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="image">Imagen del Producto</Label>
                <Input id="image" type="file" onChange={handleImageChange} accept="image/*" />
                {imagePreview && (
                  <div className="mt-4 relative aspect-video w-full max-w-sm">
                    <Image src={imagePreview} alt="Vista previa del producto" fill className="object-cover rounded-md" />
                  </div>
                )}
            </div>
            <div className="flex items-center space-x-2">
                <Switch id="featured" checked={featured} onCheckedChange={setFeatured} />
                <Label htmlFor="featured">Destacar en Novedades</Label>
            </div>
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
              >
                Cancelar
              </Button>
              <Button type="submit">Agregar Producto</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
