"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  Product,
  SingleCard,
  Category,
  products as initialProducts,
  cards as initialCards,
  categories as initialCategories,
} from "@/lib/data";

interface DataStore {
  products: Product[];
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
  removeProduct: (id: string) => void;
  cards: SingleCard[];
  setCards: (cards: SingleCard[]) => void;
  addCard: (card: SingleCard) => void;
  removeCard: (id: string) => void;
  categories: Category[];
  setCategories: (categories: Category[]) => void;
  addCategory: (category: Category) => void;
  removeCategory: (id: string) => void;
  allItems: (Product | SingleCard)[];
  newArrivals: (Product | SingleCard)[];
}

const DataStoreContext = createContext<DataStore | undefined>(undefined);

export const DataStoreProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cards, setCards] = useState<SingleCard[]>(initialCards);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const addProduct = (product: Product) => {
    setProducts((prev) => [...prev, product]);
  };

  const removeProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };
  
  const addCard = (card: SingleCard) => {
    setCards((prev) => [...prev, card]);
  };

  const removeCard = (id: string) => {
    setCards((prev) => prev.filter((c) => c.id !== id));
  };

  const addCategory = (category: Category) => {
    setCategories((prev) => [...prev, category]);
  };

  const removeCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };


  const allItems = [...products, ...cards];
  const newArrivals = [...products.slice(0, 2), ...cards.slice(0, 2)];

  const value = {
    products,
    setProducts,
    addProduct,
    removeProduct,
    cards,
    setCards,
    addCard,
    removeCard,
    categories,
    setCategories,
    addCategory,
    removeCategory,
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
