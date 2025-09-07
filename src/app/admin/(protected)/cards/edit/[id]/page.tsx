'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { categories, SingleCard } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
import Image from 'next/image';
import { useDataStore } from '@/hooks/use-data-store';
import { Switch } from '@/components/ui/switch';

const rarities: SingleCard['rarity'][] = ['Ultra Real', 'Real', 'Promocional', 'Vasallo'];

export default function EditCardPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;
  const { toast } = useToast();
  const { cards, updateCard, categories } = useDataStore();

  const [name, setName] = useState('');
  const [edition, setEdition] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [format, setFormat] = useState('');
  const [rarity, setRarity] = useState<SingleCard['rarity'] | ''>('');
  const [featured, setFeatured] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string>('');
  const [card, setCard] = useState<SingleCard | null>(null);


  useEffect(() => {
    if (id && cards.length > 0) {
      const existingCard = cards.find((p) => p.id === id);
      if (existingCard) {
        setCard(existingCard);
        setName(existingCard.name);
        setEdition(existingCard.edition);
        setPrice(String(existingCard.price));
        setStock(String(existingCard.stock));
        setFormat(existingCard.format);
        setRarity(existingCard.rarity);
        setFeatured(existingCard.featured);
        setImageDataUrl(existingCard.image);
      }
    }
  }, [id, cards]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!card || !rarity) {
        toast({ title: "Error", description: "Debes seleccionar una rareza.", variant: "destructive" });
        return;
    }

    const updatedCard: SingleCard = {
      ...card,
      name,
      format,
      price: Number(price),
      stock: Number(stock),
      image: imageDataUrl,
      edition,
      rarity,
      featured,
    };

    updateCard(updatedCard);

    toast({
      title: 'Carta actualizada',
      description: `La carta "${name}" ha sido modificada.`,
    });
    router.push('/admin/cards');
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
  
  if (!card) {
      return <div>Cargando...</div>
  }


  return (
    <div>
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">
            Editar Carta (Single)
          </CardTitle>
          <CardDescription>
            Modifica los detalles de la single.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor="name">Nombre de la Carta</Label>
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
             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
               <div className="grid gap-2">
                <Label htmlFor="rarity">Rareza</Label>
                <Select onValueChange={(value) => setRarity(value as SingleCard['rarity'])} value={rarity} required>
                  <SelectTrigger id="rarity">
                    <SelectValue placeholder="Selecciona una rareza" />
                  </SelectTrigger>
                  <SelectContent>
                    {rarities.map((r) => (
                      <SelectItem key={r} value={r}>
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="price">Precio</Label>
                <Input
                  id="price"
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                  placeholder='CLP'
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
              <Label htmlFor="image">Imagen de la Carta</Label>
              <Input id="image" type="file" onChange={handleImageChange} accept="image/*" />
              {(imagePreview || imageDataUrl) && (
                <div className="mt-4 relative aspect-[400/560] w-48">
                  <Image src={imagePreview || imageDataUrl} alt="Vista previa de la carta" fill className="object-contain rounded-md" />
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
              <Button type="submit">Guardar Cambios</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
