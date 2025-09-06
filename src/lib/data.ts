import { Instagram, Youtube, Facebook } from 'lucide-react';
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
  aiHint: string;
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
  rarity: 'Real' | 'Ultra Real' | 'Promocional' | 'Vasallo';
  edition: string;
  aiHint: string;
  featured: boolean;
};

export type Category = {
  id: string;
  name:string;
  image: string;
  slug: string;
  aiHint: string;
};

export type NewsPost = {
  id: string;
  title: string;
  date: string;
  content: string;
  image: string;
  aiHint: string;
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

export let storeProfile: StoreProfile = loadedProfile;
export let cards: SingleCard[] = cardsData;
export let products: Product[] = productsData;
export let categories: Category[] = categoriesData;
export let news: NewsPost[] = newsData;

export const allItems = [...products, ...cards];
export const newArrivals: (Product | SingleCard)[] = [...products.slice(0, 2), ...cards.slice(0, 2)];
