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
  // Initialize with local data to prevent empty states on load
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cards, setCards] = useState<SingleCard[]>(initialCards);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [storeProfile, setStoreProfile] = useState<StoreProfile>(initialStoreProfile);
  const [news, setNews] = useState<NewsPost[]>(initialNews);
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
          supabase.from('store_info').select('*'), // Removed .single()
        ]);
        
        if (productsError) throw productsError;
        if (cardsError) throw cardsError;
        if (formatsError) throw formatsError;
        if (newsError) throw newsError;
        if (storeProfileError) throw storeProfileError;
        
        // If data is fetched, replace the initial local data
        if (productsData) setProducts(productsData as Product[]);
        if (cardsData) setCards(cardsData as SingleCard[]);
        if (formatsData) setCategories(formatsData as Category[]);
        if (newsData) setNews(newsData as NewsPost[]);

        if (storeProfileData && storeProfileData.length > 0) {
          const profileFromDb = storeProfileData[0];
          const profileWithIcons: StoreProfile = {
            address: profileFromDb.address,
            logo: profileFromDb.logo,
            hours: [
                { days: 'Lunes a Viernes', time: profileFromDb.hours_weekdays },
                { days: 'Sábado', time: profileFromDb.hours_saturdays },
                { days: 'Domingo', time: 'Cerrado' }
            ],
            socialLinks: (profileFromDb.socialLinks as any[]).map((link: any) => ({
              ...link,
              icon: socialIcons[link.icon as keyof typeof socialIcons] || 'div',
            })),
            mapImage: profileFromDb.mapImage || '',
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
    const { data, error } = await supabase.from('products').insert([product]).select();
    if (error) {
      toast({ title: 'Error al agregar producto', description: error.message, variant: 'destructive'});
    }
    if (data) {
      setProducts(prev => [...prev, ...data as Product[]]);
    }
  };
  
  const updateProduct = async (updatedProduct: Product) => {
    const { id, ...productToUpdate } = updatedProduct;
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
    const profileToUpdate = {
        id: 1, // Fixed ID for the single row in store_info
        logo: profile.logo,
        address: profile.address,
        hours_weekdays: profile.hours?.find(h => h.days.includes('Lunes'))?.time,
        hours_saturdays: profile.hours?.find(h => h.days === 'Sábado')?.time,
        socialLinks: profile.socialLinks?.map(l => ({name: l.name, url: l.url, handle: l.handle, icon: Object.keys(socialIcons).find(key => socialIcons[key as keyof typeof socialIcons] === l.icon)}))
    };

    // Use upsert to either insert the row if it doesn't exist, or update it if it does.
    const { data, error } = await supabase.from('store_info').upsert(profileToUpdate).select().single();

    if (error) {
      toast({ title: 'Error al actualizar el perfil', description: error.message, variant: 'destructive'});
      return;
    }
    
    if (data) {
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
            mapImage: '', // mapImage is not in the DB, so we set it to empty.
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
      {isHydrated || categories.length > 0 ? children : <div className="flex h-screen w-full items-center justify-center"><p>Conectando con la base de datos...</p></div>}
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
