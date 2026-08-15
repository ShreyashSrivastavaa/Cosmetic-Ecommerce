export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  itemCount: number;
}

export const CATEGORIES: Category[] = [
  {
    id: 'skincare',
    name: 'Skincare',
    slug: 'skincare',
    description: 'High-potency botanical serums, rich creams, and hydrating essences for radiant skin.',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
    itemCount: 24
  },
  {
    id: 'face-care',
    name: 'Face Care',
    slug: 'face-care',
    description: 'Nourishing cleansers, targeted masks, and protective eye treatments.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
    itemCount: 18
  },
  {
    id: 'makeup',
    name: 'Makeup',
    slug: 'makeup',
    description: 'Silk-finish foundations, weightless concealers, and luminous velvet lip colors.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    itemCount: 32
  },
  {
    id: 'hair-care',
    name: 'Hair Care',
    slug: 'hair-care',
    description: 'Restorative oils, scalp revitalizing serums, and botanical shampoos.',
    image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=800&q=80',
    itemCount: 15
  },
  {
    id: 'body-care',
    name: 'Body Care',
    slug: 'body-care',
    description: 'Velvet body lotions, invigorating polish scrubs, and sun care elixirs.',
    image: 'https://images.unsplash.com/photo-1608248597263-00079e9603f7?auto=format&fit=crop&w=800&q=80',
    itemCount: 14
  },
  {
    id: 'fragrance',
    name: 'Fragrance',
    slug: 'fragrance',
    description: 'Artisanal Eau de Parfums featuring notes of amber, wild rose, and white musk.',
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
    itemCount: 10
  },
  {
    id: 'tools-accessories',
    name: 'Tools & Accessories',
    slug: 'tools-accessories',
    description: 'Jade rollers, precision brushes, and sonic facial cleansing tools.',
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80',
    itemCount: 12
  },
  {
    id: 'bundles',
    name: 'Bundles & Sets',
    slug: 'bundles',
    description: 'Curated skincare rituals and starter sets with exclusive multi-buy savings.',
    image: 'https://images.unsplash.com/photo-1512290900676-26c2a4d48dc1?auto=format&fit=crop&w=800&q=80',
    itemCount: 8
  }
];
