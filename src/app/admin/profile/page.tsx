'use client';

import { useState } from 'react';
import { storeProfile } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Trash2, PlusCircle, Upload } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function AdminProfilePage() {
  const { toast } = useToast();
  const router = useRouter();
  const [address, setAddress] = useState(storeProfile.address);
  const [hours, setHours] = useState(storeProfile.hours);
  const [mapImage, setMapImage] = useState(storeProfile.mapImage);
  const [imagePreview, setImagePreview] = useState<string | null>(null);


  const handleHourChange = (index: number, field: 'days' | 'time', value: string) => {
    const newHours = [...hours];
    newHours[index][field] = value;
    setHours(newHours);
  };
  
  const addHour = () => {
    setHours([...hours, { days: '', time: '' }]);
  }

  const removeHour = (index: number) => {
    const newHours = hours.filter((_, i) => i !== index);
    setHours(newHours);
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        setImagePreview(dataUrl);
        setMapImage(dataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send this data to your backend to save it.
    // For this prototype, we'll update the mock data directly.
    storeProfile.address = address;
    storeProfile.hours = hours;
    storeProfile.mapImage = mapImage;

    toast({
      title: 'Perfil actualizado',
      description: 'La información de la tienda ha sido guardada.',
    });
    router.refresh(); // To reflect changes in other pages
    router.push('/perfil');
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">
            Gestionar Perfil de la Tienda
          </CardTitle>
          <CardDescription>
            Actualiza la dirección y el horario de atención.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor="address">Dirección</Label>
              <Textarea
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                rows={3}
              />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="map-image">Imagen del Mapa</Label>
              <Input id="map-image" type="file" onChange={handleImageChange} accept="image/*" />
               {(imagePreview || mapImage) && (
                  <div className="mt-4 relative aspect-video w-full max-w-sm">
                    <Image src={imagePreview || mapImage} alt="Vista previa del mapa" fill className="object-cover rounded-md" />
                  </div>
                )}
            </div>

            <div className="grid gap-4">
              <Label>Horario de Atención</Label>
              {hours.map((hour, index) => (
                <div key={index} className="grid grid-cols-[1fr_1fr_auto] gap-2 items-center">
                   <Input
                      value={hour.days}
                      onChange={(e) => handleHourChange(index, 'days', e.target.value)}
                      placeholder="Días (ej. Lunes a Viernes)"
                    />
                    <Input
                      value={hour.time}
                      onChange={(e) => handleHourChange(index, 'time', e.target.value)}
                      placeholder="Horario (ej. 11:00 - 19:00 hrs.)"
                    />
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeHour(index)} className="text-red-500 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
              ))}
               <Button type="button" variant="outline" onClick={addHour} className="justify-start">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Agregar Horario
                </Button>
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
