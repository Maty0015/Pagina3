'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  Product,
  SingleCard,
  Category,
  StoreProfile,
  NewsPost,
  products as initialProducts,
  cards as initialCards,
  categories as initialCategories,
  storeProfile as initialStoreProfile,
  news as initialNews,
} from "@/lib/data";
import { supabase } from "@/lib/supabase-client";
import { Instagram, Youtube, Facebook } from 'lucide-react';
import { useToast } from "./use-toast";

const socialIcons = {
  Instagram,
  Facebook,
  Youtube,
};

interface DataStore {
  products: Product[];
  setProducts: (products: Product[]) => void;
  addProduct: (product: Omit<Product, 'id' | 'gallery'>) => Promise<void>;
  updateProduct: (product: Product) => Promise<void>;
  removeProduct: (id: string) => Promise<void>;
  cards: SingleCard[];
  setCards: (cards: SingleCard[]) => void;
  addCard: (card: Omit<SingleCard, 'id'>) => Promise<void>;
  updateCard: (card: SingleCard) => Promise<void>;
  removeCard: (id: string) => Promise<void>;
  categories: Category[];
  setCategories: (categories: Category[]) => void;
  addCategory: (category: Omit<Category, 'id'>) => Promise<void>;
  updateCategory: (category: Category) => Promise<void>;
  removeCategory: (id: string) => Promise<void>;
  storeProfile: StoreProfile;
  setStoreProfile: (profile: Partial<StoreProfile>) => void;
  news: NewsPost[];
  setNews: (news: NewsPost[]) => void;
  addNewsPost: (post: Omit<NewsPost, 'id'>) => Promise<void>;
  removeNewsPost: (id: string) => Promise<void>;
  allItems: (Product | SingleCard)[];
  newArrivals: (Product | SingleCard)[];
}

const DataStoreContext = createContext<DataStore | undefined>(undefined);

export const DataStoreProvider = ({ children }: { children: ReactNode }) => {
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [cards, setCards] = useState<SingleCard[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [storeProfile, setStoreProfile] = useState<StoreProfile>(initialStoreProfile);
  const [news, setNews] = useState<NewsPost[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          { data: productsData, error: productsError },
          { data: cardsData, error: cardsError },
          { data: formatsData, error: formatsError },
          { data: newsData, error: newsError },
          { data: storeProfileData, error: storeProfileError },
        ] = await Promise.all([
          supabase.from('products').select('*').order('name', { ascending: true }),
          supabase.from('cards').select('*').order('name', { ascending: true }),
          supabase.from('formats').select('*').order('name', { ascending: true }),
          supabase.from('news').select('*').order('date', { ascending: false }),
          supabase.from('store_info').select('*').single(),
        ]);
        
        if (productsError) throw productsError;
        if (cardsError) throw cardsError;
        if (formatsError) throw formatsError;
        if (newsError) throw newsError;
        if (storeProfileError) throw storeProfileError;
        
        setProducts((productsData as Product[]) || []);
        setCards((cardsData as SingleCard[]) || []);
        setCategories((formatsData as Category[]) || []);
        setNews((newsData as NewsPost[]) || []);

        if (storeProfileData) {
          const profileWithIcons: StoreProfile = {
            address: storeProfileData.address,
            logo: storeProfileData.logo,
            hours: [
                { days: 'Lunes a Viernes', time: storeProfileData.hours_weekdays },
                { days: 'Sábado', time: storeProfileData.hours_saturdays },
                { days: 'Domingo', time: 'Cerrado' }
            ],
            socialLinks: (storeProfileData.socialLinks as any[]).map((link: any) => ({
              ...link,
              icon: socialIcons[link.icon as keyof typeof socialIcons] || 'div',
            })),
            mapImage: storeProfileData.mapImage,
          };
          setStoreProfile(profileWithIcons);
        }
        
      } catch (error: any) {
        console.error("Error fetching data from Supabase:", error);
        toast({ title: 'Error de Conexión', description: `No se pudieron cargar los datos: ${error.message}`, variant: 'destructive' });
      } finally {
        setIsHydrated(true);
      }
    };
    
    fetchData();
  }, [toast]);

  const addProduct = async (product: Omit<Product, 'id' | 'gallery'>) => {
    const { edition, ...restOfProduct } = product; // Exclude edition
    const { data, error } = await supabase.from('products').insert([restOfProduct]).select();
    if (error) {
      toast({ title: 'Error al agregar producto', description: error.message, variant: 'destructive'});
    }
    if (data) {
      setProducts(prev => [...prev, ...data as Product[]]);
    }
  };
  
  const updateProduct = async (updatedProduct: Product) => {
    const { id, edition, ...productToUpdate } = updatedProduct; // Exclude edition
    const { data, error } = await supabase.from('products').update(productToUpdate).eq('id', id).select();
     if (error) {
      toast({ title: 'Error al actualizar producto', description: error.message, variant: 'destructive'});
    }
    if (data) {
      setProducts((prev) => prev.map((p) => (p.id === id ? data[0] as Product : p)));
    }
  };

  const removeProduct = async (id: string) => {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) {
      toast({ title: 'Error al eliminar producto', description: error.message, variant: 'destructive'});
    } else {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };
  
  const addCard = async (card: Omit<SingleCard, 'id'>) => {
    const { data, error } = await supabase.from('cards').insert([card]).select();
    if (error) {
      toast({ title: 'Error al agregar carta', description: error.message, variant: 'destructive'});
    }
    if (data) {
      setCards(prev => [...prev, ...data as SingleCard[]]);
    }
  };

  const updateCard = async (updatedCard: SingleCard) => {
     const { id, ...cardToUpdate } = updatedCard;
    const { data, error } = await supabase.from('cards').update(cardToUpdate).eq('id', id).select();
     if (error) {
      toast({ title: 'Error al actualizar carta', description: error.message, variant: 'destructive'});
    }
    if (data) {
      setCards((prev) => prev.map((c) => (c.id === id ? data[0] as SingleCard : c)));
    }
  };

  const removeCard = async (id: string) => {
    const { error } = await supabase.from('cards').delete().eq('id', id);
    if (error) {
      toast({ title: 'Error al eliminar carta', description: error.message, variant: 'destructive'});
    } else {
      setCards((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const addCategory = async (category: Omit<Category, 'id'>) => {
    const { data, error } = await supabase.from('formats').insert([category]).select();
    if (error) {
      toast({ title: 'Error al agregar categoría', description: error.message, variant: 'destructive'});
    }
    if (data) {
      setCategories(prev => [...prev, ...data as Category[]]);
    }
  };
  
  const updateCategory = async (updatedCategory: Category) => {
    const { id, ...categoryToUpdate } = updatedCategory;
    const { data, error } = await supabase.from('formats').update(categoryToUpdate).eq('id', id).select();
    if (error) {
      toast({ title: 'Error al actualizar categoría', description: error.message, variant: 'destructive'});
    }
    if (data) {
      setCategories((prev) => prev.map((c) => (c.id === id ? data[0] as Category : c)));
    }
  };

  const removeCategory = async (id: string) => {
    const { error } = await supabase.from('formats').delete().eq('id', id);
    if (error) {
      toast({ title: 'Error al eliminar categoría', description: error.message, variant: 'destructive'});
    } else {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    }
  };
  
  const addNewsPost = async (post: Omit<NewsPost, 'id'>) => {
     const { data, error } = await supabase.from('news').insert([post]).select();
    if (error) {
      toast({ title: 'Error al agregar noticia', description: error.message, variant: 'destructive'});
    }
    if (data) {
      setNews(prev => [data[0] as NewsPost, ...prev]);
    }
  };

  const removeNewsPost = async (id: string) => {
     const { error } = await supabase.from('news').delete().eq('id', id);
    if (error) {
      toast({ title: 'Error al eliminar noticia', description: error.message, variant: 'destructive'});
    } else {
      setNews((prev) => prev.filter((p) => p.id !== id));
    }
  };
  
  const updateStoreProfile = async (profile: Partial<StoreProfile>) => {
    // Prepare the object for Supabase, ensuring it matches the table schema.
    const { mapImage, ...restOfProfile } = profile;
    const profileToUpdate = {
        logo: restOfProfile.logo,
        address: restOfProfile.address,
        mapImage: mapImage,
        hours_weekdays: restOfProfile.hours?.find(h => h.days === 'Lunes a Viernes')?.time,
        hours_saturdays: restOfProfile.hours?.find(h => h.days === 'Sábado')?.time,
        // The 'icon' component cannot be saved to JSON, so we get its name.
        socialLinks: restOfProfile.socialLinks?.map(l => ({name: l.name, url: l.url, handle: l.handle, icon: Object.keys(socialIcons).find(key => socialIcons[key as keyof typeof socialIcons] === l.icon)}))
    };

    // Update the single row in store_info where id = 1
    const { data, error } = await supabase.from('store_info').update(profileToUpdate).eq('id', 1).select().single();

    if (error) {
      toast({ title: 'Error al actualizar el perfil', description: error.message, variant: 'destructive'});
      return;
    }
    
    if (data) {
        // After successful update, update the local state.
        const newProfileWithIcons: StoreProfile = {
            address: data.address,
            logo: data.logo,
            hours: [
                { days: 'Lunes a Viernes', time: data.hours_weekdays },
                { days: 'Sábado', time: data.hours_saturdays },
                { days: 'Domingo', time: 'Cerrado' }
            ],
            socialLinks: (data.socialLinks as any[]).map((link: any) => ({
              ...link,
              icon: socialIcons[link.icon as keyof typeof socialIcons] || 'div',
            })),
            mapImage: data.mapImage,
          };
        setStoreProfile(newProfileWithIcons);
    }
  };

  const allItems = [...products, ...cards];
  const newArrivals = allItems.filter(item => item.featured);

  const value = {
    products,
    setProducts,
    addProduct,
    updateProduct,
    removeProduct,
    cards,
    setCards,
    addCard,
    updateCard,
    removeCard,
    categories,
    setCategories,
    addCategory,
    updateCategory,
    removeCategory,
    storeProfile,
    setStoreProfile: updateStoreProfile,
    news,
    setNews,
    addNewsPost,
    removeNewsPost,
    allItems,
    newArrivals,
  };

  return (
    <DataStoreContext.Provider value={value}>
      {isHydrated ? children : <div className="flex h-screen w-full items-center justify-center"><p>Conectando con la base de datos...</p></div>}
    </DataStoreContext.Provider>
  );
};

export const useDataStore = () => {
  const context = useContext(DataStoreContext);
  if (context === undefined) {
    throw new Error("useDataStore must be used within a DataStoreProvider");
  }
  return context;
};

    