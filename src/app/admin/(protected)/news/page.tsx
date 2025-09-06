'use client';

import { useState } from 'react';
import { useDataStore } from '@/hooks/use-data-store';
import { NewsPost } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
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
import { Trash2, Edit, PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import Image from 'next/image';

export default function AdminNewsPage() {
  const { news, addNewsPost, removeNewsPost } = useDataStore();
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string>('');
  const { toast } = useToast();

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

  const handleAddPost = () => {
    if (newTitle.trim() && newContent.trim()) {
      const newPost: NewsPost = {
        id: `news-${Date.now()}`,
        title: newTitle,
        content: newContent,
        date: new Date().toISOString(),
        image: imageDataUrl || `https://picsum.photos/600/400?random=${Date.now()}`,
        aiHint: 'news post',
      };
      addNewsPost(newPost);
      setNewTitle('');
      setNewContent('');
      setImageDataUrl('');
      setImagePreview(null);
      toast({ title: 'Noticia agregada', description: newPost.title });
    } else {
      toast({
        title: 'Error',
        description: 'El título y el contenido no pueden estar vacíos.',
        variant: 'destructive',
      });
    }
  };

  const handleDeletePost = (id: string) => {
    const postToDelete = news.find((post) => post.id === id);
    if (postToDelete) {
      removeNewsPost(id);
      toast({ title: 'Noticia eliminada', description: postToDelete.title });
    }
  };

  return (
    <div>
      <header className="mb-8">
        <h1 className="font-headline text-4xl font-bold text-primary">
          Gestionar Noticias
        </h1>
        <p className="mt-2 text-muted-foreground">
          Añade, edita o elimina las noticias de tu tienda.
        </p>
      </header>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PlusCircle className="h-5 w-5" />
            Agregar Nueva Noticia
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Input
            placeholder="Título de la noticia"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <Textarea
            placeholder="Contenido de la noticia..."
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            rows={5}
          />
           <div className="grid gap-2">
                <Label htmlFor="image">Imagen de la Noticia</Label>
                <Input id="image" type="file" onChange={handleImageChange} accept="image/*" />
                {imagePreview && (
                  <div className="mt-4 relative aspect-video w-full max-w-sm">
                    <Image src={imagePreview} alt="Vista previa de la noticia" fill className="object-cover rounded-md" />
                  </div>
                )}
            </div>
          <Button onClick={handleAddPost}>Agregar Noticia</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Noticias Existentes</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Título</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {news.map((post) => (
                <TableRow key={post.id}>
                  <TableCell className="font-medium">{post.title}</TableCell>
                  <TableCell>
                    {new Date(post.date).toLocaleDateString('es-CL')}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" disabled>
                      <Edit className="h-4 w-4" />
                      <span className="sr-only">Editar</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeletePost(post.id)}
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
