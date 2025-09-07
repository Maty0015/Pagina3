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
import { Instagram, Youtube, Facebook } from 'lucide-react';

const socialIcons = {
  Instagram,
  Facebook,
  Youtube,
};

interface DataStore {
  products: Product[];
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  removeProduct: (id: string) => void;
  cards: SingleCard[];
  setCards: (cards: SingleCard[]) => void;
  addCard: (card: SingleCard) => void;
  updateCard: (card: SingleCard) => void;
  removeCard: (id: string) => void;
  categories: Category[];
  setCategories: (categories: Category[]) => void;
  addCategory: (category: Category) => void;
  updateCategory: (category: Category) => void;
  removeCategory: (id: string) => void;
  storeProfile: StoreProfile;
  setStoreProfile: (profile: StoreProfile) => void;
  news: NewsPost[];
  setNews: (news: NewsPost[]) => void;
  addNewsPost: (post: NewsPost) => void;
  removeNewsPost: (id: string) => void;
  allItems: (Product | SingleCard)[];
  newArrivals: (Product | SingleCard)[];
}

const DataStoreContext = createContext<DataStore | undefined>(undefined);

const useLocalStorage = <T,>(key: string, initialValue: T) => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      const parsedItem = item ? JSON.parse(item) : initialValue;

      if (key === 'storeProfile' && parsedItem.socialLinks) {
          parsedItem.socialLinks = parsedItem.socialLinks.map((link: any) => ({
              ...link,
              icon: socialIcons[link.icon as keyof typeof socialIcons] || 'div',
          }));
      }

      return parsedItem;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        let storableValue = valueToStore;
        if(key === 'storeProfile' && (storableValue as any).socialLinks){
            storableValue = {
                ...(storableValue as any),
                socialLinks: (storableValue as any).socialLinks.map((link: any) => ({
                    ...link,
                    icon: Object.keys(socialIcons).find(key => socialIcons[key as keyof typeof socialIcons] === link.icon) || 'div',
                }))
            }
        }
        window.localStorage.setItem(key, JSON.stringify(storableValue));
      }
    } catch (error) {
      console.log(error);
    }
  };

  return [storedValue, setValue] as const;
};


export const DataStoreProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useLocalStorage<Product[]>('products', initialProducts);
  const [cards, setCards] = useLocalStorage<SingleCard[]>('cards', initialCards);
  const [categories, setCategories] = useLocalStorage<Category[]>('categories', initialCategories);
  const [storeProfile, setStoreProfile] = useLocalStorage<StoreProfile>('storeProfile', initialStoreProfile);
  const [news, setNews] = useLocalStorage<NewsPost[]>('news', initialNews);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
  };
  
  const updateProduct = (updatedProduct: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)));
  };

  const removeProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };
  
  const addCard = (card: SingleCard) => {
    setCards((prev) => [card, ...prev]);
  };

  const updateCard = (updatedCard: SingleCard) => {
    setCards((prev) => prev.map((c) => (c.id === updatedCard.id ? updatedCard : c)));
  };

  const removeCard = (id: string) => {
    setCards((prev) => prev.filter((c) => c.id !== id));
  };

  const addCategory = (category: Category) => {
    setCategories((prev) => [category, ...prev]);
  };
  
  const updateCategory = (updatedCategory: Category) => {
    setCategories((prev) => prev.map((c) => (c.id === updatedCategory.id ? updatedCategory : c)));
  };

  const removeCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };
  
  const addNewsPost = (post: NewsPost) => {
    setNews((prev) => [post, ...prev]);
  };

  const removeNewsPost = (id: string) => {
    setNews((prev) => prev.filter((p) => p.id !== id));
  };

  const allItems = [...products, ...cards];
  const newArrivals = [...products.slice(-2), ...cards.slice(-4)].sort(() => 0.5 - Math.random());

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
    setStoreProfile,
    news,
    setNews,
    addNewsPost,
    removeNewsPost,
    allItems,
    newArrivals,
  };

  // Render children only after the state is hydrated
  return (
    <DataStoreContext.Provider value={value}>
      {isHydrated ? children : null}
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
