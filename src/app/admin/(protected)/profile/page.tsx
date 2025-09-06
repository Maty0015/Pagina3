'use client';

import { useState, useEffect } from 'react';
import { useDataStore } from '@/hooks/use-data-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Trash2, PlusCircle, Upload } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Logo } from '@/components/logo';

export default function AdminProfilePage() {
  const { storeProfile, setStoreProfile } = useDataStore();
  const { toast } = useToast();
  const router = useRouter();

  const [address, setAddress] = useState('');
  const [hours, setHours] = useState<{ days: string; time: string }[]>([]);
  const [mapImage, setMapImage] = useState('');
  const [logo, setLogo] = useState('');
  
  const [mapImagePreview, setMapImagePreview] = useState<string | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  useEffect(() => {
    if (storeProfile) {
      setAddress(storeProfile.address);
      setHours(storeProfile.hours);
      setMapImage(storeProfile.mapImage);
      setLogo(storeProfile.logo);
    }
  }, [storeProfile]);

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

  const handleMapImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        setMapImagePreview(dataUrl);
        setMapImage(dataUrl);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUrl = reader.result as string;
        setLogoPreview(dataUrl);
        setLogo(dataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStoreProfile({
      ...storeProfile,
      address,
      hours,
      mapImage,
      logo,
    });

    toast({
      title: 'Perfil actualizado',
      description: 'La información de la tienda ha sido guardada.',
    });
    router.push('/perfil');
  };

  return (
    <div>
       <header className="mb-8">
        <h1 className="font-headline text-4xl font-bold text-primary">
          Configuración de la Tienda
        </h1>
        <p className="mt-2 text-muted-foreground">
          Edita la información que se muestra en la página de perfil y el logo de la cabecera.
        </p>
      </header>

      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="grid gap-8">
             <div className="grid gap-4">
                <Label className='text-lg font-medium'>Logo de la Tienda</Label>
                <Input id="logo-image" type="file" onChange={handleLogoChange} accept="image/*" className='max-w-sm'/>
                <div className='mt-2'>
                    {logoPreview ? (
                      <Image src={logoPreview} alt="Vista previa del logo" width={150} height={40} className="object-contain h-12 w-auto" />
                    ) : (
                      <Logo logoUrl={logo}/>
                    )}
                </div>
            </div>

            <div className="grid gap-2">
              <Label className='text-lg font-medium' htmlFor="address">Dirección</Label>
              <Textarea
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                rows={3}
                className='max-w-sm'
              />
            </div>

            <div className="grid gap-4">
              <Label className='text-lg font-medium'>Horario de Atención</Label>
              <div className='space-y-3'>
              {hours.map((hour, index) => (
                <div key={index} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-2 items-center max-w-xl">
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
              </div>
               <Button type="button" variant="outline" onClick={addHour} className="justify-start w-fit">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Agregar Horario
                </Button>
            </div>
            
            <div className="grid gap-2">
              <Label className='text-lg font-medium' htmlFor="map-image">Imagen del Mapa</Label>
              <Input id="map-image" type="file" onChange={handleMapImageChange} accept="image/*" className='max-w-sm'/>
               {(mapImagePreview || mapImage) && (
                  <div className="mt-4 relative aspect-video w-full max-w-sm rounded-md overflow-hidden">
                    <Image src={mapImagePreview || mapImage} alt="Vista previa del mapa" fill className="object-cover" />
                  </div>
                )}
            </div>

            <div className="flex justify-start gap-2">
              <Button type="submit">Guardar Cambios</Button>
               <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
              >
                Cancelar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
