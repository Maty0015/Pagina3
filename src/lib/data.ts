import { Instagram, Youtube, Facebook } from 'lucide-react';
import profileData from './profile.json';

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
};

export type Category = {
  id: string;
  name:string;
  image: string;
  slug: string;
  aiHint: string;
};

type StoreProfile = {
  address: string;
  hours: { days: string; time: string }[];
  socialLinks: {
    name: string;
    icon: any; // Lucide icon
    url: string;
    handle: string;
  }[];
  mapImage: string;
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
    icon: socialIcons[link.icon as keyof typeof socialIcons],
  })),
};

export let storeProfile: StoreProfile = loadedProfile;


export let newArrivals: (Product | SingleCard)[] = [
  {
    id: 'prod-01',
    name: 'Caja de Mitos y Leyendas: Águila Imperial',
    type: 'product',
    price: 45000,
    stock: 5,
    format: 'imperio',
    image: 'https://picsum.photos/600/400',
    description: 'Caja sellada con 24 sobres de la edición Águila Imperial.',
    edition: 'Águila Imperial',
    gallery: [],
    aiHint: 'fantasy box',
  },
  {
    id: 'card-amarillo',
    name: 'Signo Amarillo',
    type: 'single',
    price: 25000,
    stock: 1,
    format: 'imperio',
    image: '/signo-amarillo.jpg',
    rarity: 'Ultra Real',
    edition: 'Bestiario',
    aiHint: 'yellow sign',
  },
  {
    id: 'prod-02',
    name: 'Toolkit 2024',
    type: 'product',
    price: 25000,
    stock: 10,
    format: 'primer-bloque',
    image: 'https://picsum.photos/600/400',
    description: 'Kit de inicio con todo lo necesario para empezar a jugar.',
    edition: 'Toolkit 2024',
    gallery: [],
    aiHint: 'card toolkit',
  },
  {
    id: 'card-02',
    name: 'Guillatún',
    type: 'single',
    price: 8000,
    stock: 1,
    format: 'primer-bloque',
    image: 'https://picsum.photos/400/560',
    rarity: 'Real',
    edition: 'El Reto',
    aiHint: 'fantasy ritual',
  },
];

export let categories: Category[] = [
  {
    id: 'cat-01',
    name: 'Formato Imperio',
    slug: 'imperio',
    image: 'https://picsum.photos/500/300',
    aiHint: 'roman empire',
  },
  {
    id: 'cat-02',
    name: 'Primer Bloque',
    slug: 'primer-bloque',
    image: 'https://picsum.photos/500/300',
    aiHint: 'ancient scroll',
  },
  {
    id: 'cat-03',
    name: 'Bloque Furia',
    slug: 'furia',
    image: 'https://picsum.photos/500/300',
    aiHint: 'epic battle',
  },
  {
    id: 'cat-04',
    name: 'Otros TCGs',
    slug: 'otros',
    image: 'https://picsum.photos/500/300',
    aiHint: 'card collection',
  },
];

export let products: Product[] = [
  ...newArrivals.filter((item) => item.type === 'product') as Product[],
  {
    id: 'prod-03',
    name: 'Display Box - Leyendas Primer Bloque',
    type: 'product',
    price: 40000,
    stock: 3,
    format: 'primer-bloque',
    image: 'https://picsum.photos/600/400',
    description: 'Caja con 24 sobres de la re-edición de Primer Bloque.',
    edition: 'Leyendas Primer Bloque',
    gallery: [],
    aiHint: 'legendary book',
  },
];

export let cards: SingleCard[] = [
  ...newArrivals.filter((item) => item.type === 'single') as SingleCard[],
  {
    id: 'card-03',
    name: 'Horus',
    type: 'single',
    price: 12000,
    stock: 5,
    format: 'imperio',
    image: 'https://picsum.photos/400/560',
    rarity: 'Ultra Real',
    edition: 'Águila Imperial',
    aiHint: 'egyptian god',
  },
  {
    id: 'card-04',
    name: 'Fe sin Límite',
    type: 'single',
    price: 5000,
    stock: 10,
    format: 'imperio',
    image: 'https://picsum.photos/400/560',
    rarity: 'Real',
    edition: 'Águila Imperial',
    aiHint: 'holy light',
  },
  {
    id: 'card-05',
    name: 'Kayser',
    type: 'single',
    price: 20000,
    stock: 2,
    format: 'primer-bloque',
    image: 'https://picsum.photos/400/560',
    rarity: 'Promocional',
    edition: 'El Reto',
    aiHint: 'fantasy emperor',
  },
  {
    id: 'card-06',
    name: 'Caballero Errante',
    type: 'single',
    price: 2000,
    stock: 15,
    format: 'furia',
    image: 'https://picsum.photos/400/560',
    rarity: 'Vasallo',
    edition: 'Furia',
    aiHint: 'fantasy knight',
  },
];

export const allItems = [...products, ...cards];
