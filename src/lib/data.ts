import { Instagram, Youtube, Facebook } from 'lucide-react';
// Data is now fetched from Supabase, so local JSON files are just for initial structure reference.
import profileData from './profile.json';
import cardsData from './cards.json';
import productsData from './products.json';
import categoriesData from './categories.json';
import newsData from './news.json';


export type Product = {
  id: string;
  name: string;
  type: 'product';
  format: string;
  price: number;
  stock: number;
  image: string;
  description: string;
  edition: string;
  gallery: string[];
  dataAiHint: string;
  featured: boolean;
};

export type SingleCard = {
  id: string;
  name: string;
  type: 'single';
  format: string;
  price: number;
  stock: number;
  image: string;
  edition: string;
  dataAiHint: string;
  featured: boolean;
};

export type Category = {
  id: string;
  name:string;
  image: string;
  slug: string;
  dataAiHint: string;
};

export type NewsPost = {
  id: string;
  title: string;
  date: string;
  content: string;
  image: string;
  dataAiHint: string;
};

export type StoreProfile = {
  address: string;
  hours: { days: string; time: string }[];
  socialLinks: {
    name: string;
    icon: any; // Lucide icon
    url: string;
    handle: string;
  }[];
  mapImage: string;
  logo: string;
};

const socialIcons = {
  Instagram,
  Facebook,
  Youtube,
};

// We need to map the icon names from the JSON to the actual components
const loadedProfile: StoreProfile = {
  ...profileData,
  socialLinks: profileData.socialLinks.map(link => ({
    ...link,
    icon: socialIcons[link.icon as keyof typeof socialIcons] || 'div',
  })),
};

// These are now just fallback initial values
export let storeProfile: StoreProfile = loadedProfile;
export let cards: SingleCard[] = [];
export let products: Product[] = [];
export let categories: Category[] = [];
export let news: NewsPost[] = [];

export const allItems = [...products, ...cards];
export const newArrivals: (Product | SingleCard)[] = [...products.slice(0, 2), ...cards.slice(0, 2)];
