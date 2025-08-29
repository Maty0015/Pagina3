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
import { Trash2, PlusCircle } from 'lucide-react';

export default function AdminProfilePage() {
  const { toast } = useToast();
  const [address, setAddress] = useState(storeProfile.address);
  const [hours, setHours] = useState(storeProfile.hours);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    storeProfile.address = address;
    storeProfile.hours = hours;
    toast({
      title: 'Perfil actualizado',
      description: 'La información de la tienda ha sido guardada.',
    });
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

            <div className="flex justify-end">
              <Button type="submit">Guardar Cambios</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
