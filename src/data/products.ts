export interface ProductVariantSize {
  id: string;
  label: string;
  price: number;
}

export interface ProductVariantShade {
  id: string;
  name: string;
  hex: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  helpfulCount: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  isNew?: boolean;
  isBestseller?: boolean;
  isFeatured?: boolean;
  isEco?: boolean;
  rating: number;
  reviewCount: number;
  images: string[];
  angles360?: string[];
  shortDescription: string;
  description: string;
  sizes?: ProductVariantSize[];
  shades?: ProductVariantShade[];
  skinTypes: string[];
  concerns: string[];
  ingredients: string[];
  howToUse: string;
  stock: number;
  reviews: ProductReview[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    sku: 'AUR-GLW-001',
    name: 'Celestial Youth Elixir & Niacinamide Serum',
    brand: 'Aura Botanicals',
    category: 'skincare',
    subcategory: 'Serums',
    price: 68.00,
    originalPrice: 85.00,
    discountPercent: 20,
    isBestseller: true,
    isFeatured: true,
    isEco: true,
    rating: 4.9,
    reviewCount: 142,
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
    ],
    angles360: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=400&q=80'
    ],
    shortDescription: 'A multi-correctional facial oil serum infused with 10% Niacinamide and hyaluronic spheres for glass skin radiance.',
    description: 'Transform your complexion with our award-winning Celestial Youth Elixir. Formulated with cold-pressed rosehip seed oil, 10% Niacinamide, and triple-molecular hyaluronic acid, this serum locks in deep cellular hydration while visually refining pores and evening skin texture.',
    sizes: [
      { id: '30ml', label: '30 ml / 1.0 fl. oz.', price: 68.00 },
      { id: '50ml', label: '50 ml / 1.7 fl. oz.', price: 92.00 }
    ],
    skinTypes: ['Oily', 'Combination', 'Dry', 'Sensitive'],
    concerns: ['Anti-aging', 'Hydration', 'Brightening', 'Dark Spots'],
    ingredients: [
      'Cold-Pressed Rosehip Seed Oil',
      '10% Niacinamide (Vitamin B3)',
      'Sodium Hyaluronate Crosspolymer',
      'Bakuchiol (Natural Retinol Alternative)',
      'Damask Rose Flower Extract',
      'Organic Squalane'
    ],
    howToUse: 'Dispense 3-4 drops onto clean palms. Warm between hands and gently press into damp face, neck, and décolletage morning and evening before moisturizers.',
    stock: 45,
    reviews: [
      {
        id: 'rev-1',
        author: 'Elena Rostova',
        rating: 5,
        date: '2026-07-28',
        title: 'Obsessed with the glow!',
        comment: 'My skin turned from dull to glowing within 5 days! It absorbs quickly without feeling greasy under makeup.',
        verified: true,
        helpfulCount: 29
      },
      {
        id: 'rev-2',
        author: 'Sophia Chen',
        rating: 5,
        date: '2026-08-02',
        title: 'Cleared my stubborn hyperpigmentation',
        comment: 'I have sensitive skin and usually break out with serums. This is gentle yet incredibly effective.',
        verified: true,
        helpfulCount: 14
      }
    ]
  },
  {
    id: 'prod-02',
    sku: 'AUR-MKP-002',
    name: 'Velvet Silk Luminous Foundation',
    brand: 'Aura Atelier',
    category: 'makeup',
    subcategory: 'Foundation',
    price: 52.00,
    isNew: true,
    isBestseller: true,
    isFeatured: true,
    rating: 4.8,
    reviewCount: 98,
    images: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80'
    ],
    shortDescription: 'Weightless medium-to-buildable coverage foundation with a breathable satin-matte finish.',
    description: 'Effortlessly blur imperfections with Velvet Silk Foundation. Formulated with micro-pigments and botanical squalane to nourish skin while delivering 16-hour sweat and humidity-resistant wear.',
    sizes: [
      { id: '30ml', label: '30 ml / 1.0 fl. oz.', price: 52.00 }
    ],
    shades: [
      { id: 'shade-01', name: '01 Fair Alabaster', hex: '#FDF0E6' },
      { id: 'shade-02', name: '02 Light Vanilla', hex: '#F3D6BF' },
      { id: 'shade-03', name: '03 Warm Honey', hex: '#E5B993' },
      { id: 'shade-04', name: '04 Medium Caramel', hex: '#C68E65' },
      { id: 'shade-05', name: '05 Deep Amber', hex: '#8D5837' }
    ],
    skinTypes: ['Oily', 'Combination', 'Dry'],
    concerns: ['Redness', 'Dark Spots'],
    ingredients: [
      'Plant Squalane',
      'Vitamin E Acetate',
      'Silk Peptide Extract',
      'Titanium Dioxide (SPF 15)'
    ],
    howToUse: 'Apply 1-2 pumps onto the back of your hand. Blend outward from the center of the face using a foundation brush or damp sponge.',
    stock: 60,
    reviews: [
      {
        id: 'rev-3',
        author: 'Chloe Bennett',
        rating: 5,
        date: '2026-08-05',
        title: 'Doesn’t settle into fine lines',
        comment: 'Finally a foundation that looks like second skin! The shade match was spot on.',
        verified: true,
        helpfulCount: 18
      }
    ]
  },
  {
    id: 'prod-03',
    sku: 'AUR-SKN-003',
    name: 'Hydra-Plump Ceramide Night Cloud Cream',
    brand: 'Aura Botanicals',
    category: 'skincare',
    subcategory: 'Moisturizers',
    price: 58.00,
    originalPrice: 70.00,
    discountPercent: 17,
    isBestseller: true,
    isEco: true,
    rating: 4.9,
    reviewCount: 115,
    images: [
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608248597263-00079e9603f7?auto=format&fit=crop&w=800&q=80'
    ],
    shortDescription: 'A cushiony night cream enriched with 5 essential ceramides and blue tansy oil.',
    description: 'Repair your skin barrier while you sleep. Hydra-Plump Night Cloud Cream deeply drenches dry skin, soothing redness and sealing in active botanical nutrients overnight.',
    sizes: [
      { id: '50ml', label: '50 ml / 1.7 fl. oz.', price: 58.00 },
      { id: '100ml', label: '100 ml / 3.4 fl. oz. Refill', price: 95.00 }
    ],
    skinTypes: ['Dry', 'Sensitive', 'Combination'],
    concerns: ['Hydration', 'Anti-aging', 'Redness'],
    ingredients: [
      'Ceramides NP, AP, EOP',
      'Blue Tansy Essential Oil',
      'Centella Asiatica (Cica)',
      'Shea Butter'
    ],
    howToUse: 'Smooth a nickel-sized amount over face and neck as the final step of your nighttime routine.',
    stock: 30,
    reviews: [
      {
        id: 'rev-4',
        author: 'Marcus Vance',
        rating: 5,
        date: '2026-07-20',
        title: 'Saved my peeling winter skin',
        comment: 'Soothing, non-comedogenic, and smells subtly of lavender and chamomile.',
        verified: true,
        helpfulCount: 22
      }
    ]
  },
  {
    id: 'prod-04',
    sku: 'AUR-LIP-004',
    name: 'Rose Gold Satin Matte Lipstick',
    brand: 'Aura Atelier',
    category: 'makeup',
    subcategory: 'Lipstick',
    price: 34.00,
    isFeatured: true,
    rating: 4.7,
    reviewCount: 76,
    images: [
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1625093742435-6fa192b6fb10?auto=format&fit=crop&w=800&q=80'
    ],
    shortDescription: 'Pigment-packed lipstick infused with hyaluronic spheres and jojoba butter.',
    description: 'Delivers intense color payoff in one magnetic swipe. Formula conditions lips without drying or feathering for up to 8 hours.',
    shades: [
      { id: 'l-01', name: 'Velvet Rose', hex: '#B8324F' },
      { id: 'l-02', name: 'Nude Cashmere', hex: '#C88A78' },
      { id: 'l-03', name: 'Burnt Plum', hex: '#632837' }
    ],
    skinTypes: ['All'],
    concerns: ['Hydration'],
    ingredients: ['Organic Jojoba Oil', 'Hyaluronic Spheres', 'Wild Berry Wax'],
    howToUse: 'Apply directly from bullet starting at center of upper lip and gliding outward.',
    stock: 50,
    reviews: []
  },
  {
    id: 'prod-05',
    sku: 'AUR-FRG-005',
    name: 'Midnight Amber Eau de Parfum',
    brand: 'Maison Aura',
    category: 'fragrance',
    subcategory: 'Perfume',
    price: 110.00,
    isNew: true,
    isFeatured: true,
    rating: 5.0,
    reviewCount: 41,
    images: [
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80'
    ],
    shortDescription: 'An intoxicating warm gourmand fragrance with black amber, vanilla orchid, and sandalwood.',
    description: 'Midnight Amber evokes warm cozy evenings under starlit skies. Top notes of caramelized bergamot give way to a heart of dark vanilla orchid and a lingering woody amber base.',
    sizes: [
      { id: '50ml', label: '50 ml / 1.7 fl. oz.', price: 110.00 },
      { id: '100ml', label: '100 ml / 3.4 fl. oz.', price: 165.00 }
    ],
    skinTypes: ['All'],
    concerns: [],
    ingredients: ['Organic Sugarcane Alcohol', 'Fragrance Oils', 'Sandalwood Essential Oil'],
    howToUse: 'Spritz on pulse points (wrists, neck, inner elbows). Do not rub wrists together after application.',
    stock: 25,
    reviews: []
  },
  {
    id: 'prod-06',
    sku: 'AUR-TOL-006',
    name: 'Dual-Ended Xiuyan Jade Facial Roller & Gua Sha',
    brand: 'Aura Rituals',
    category: 'tools-accessories',
    subcategory: 'Tools',
    price: 38.00,
    isEco: true,
    rating: 4.8,
    reviewCount: 63,
    images: [
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80'
    ],
    shortDescription: 'Authentic 100% natural Xiuyan Jade roller and curved gua sha stone set to boost lymphatic drainage.',
    description: 'Sculpt and depuff your face with our hand-polished Jade tool set. Promotes circulation, relieves facial tension, and enhances serum absorption.',
    skinTypes: ['All'],
    concerns: ['Anti-aging', 'Hydration'],
    ingredients: ['100% Certified Natural Green Jade'],
    howToUse: 'Apply 3 drops of face oil. Roll upward and outward along cheekbones, jawline, and forehead.',
    stock: 40,
    reviews: []
  },
  {
    id: 'prod-07',
    sku: 'AUR-BND-007',
    name: 'The Glass Skin 4-Step Discovery Ritual Bundle',
    brand: 'Aura Botanicals',
    category: 'bundles',
    subcategory: 'Bundles',
    price: 135.00,
    originalPrice: 180.00,
    discountPercent: 25,
    isBestseller: true,
    isFeatured: true,
    rating: 4.95,
    reviewCount: 210,
    images: [
      'https://images.unsplash.com/photo-1512290900676-26c2a4d48dc1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
    ],
    shortDescription: 'Complete 4-step skincare system containing Cleanser, Serum, Cloud Cream, and Jade Roller.',
    description: 'The ultimate luxury skincare ritual bundle. Experience deeply hydrated, luminescent glass skin in 4 simple morning and evening steps.',
    skinTypes: ['Oily', 'Dry', 'Combination', 'Sensitive'],
    concerns: ['Hydration', 'Brightening', 'Anti-aging'],
    ingredients: ['Niacinamide', 'Hyaluronic Acid', 'Ceramides', 'Botanical Squalane'],
    howToUse: 'Step 1: Cleanse with gentle foam. Step 2: Apply Youth Elixir. Step 3: Seal with Cloud Cream. Step 4: Massage with Jade Roller.',
    stock: 20,
    reviews: []
  },
  {
    id: 'prod-08',
    sku: 'AUR-HAR-008',
    name: 'Botanical Scalp Therapy & Argan Elixir',
    brand: 'Aura Hair',
    category: 'hair-care',
    subcategory: 'Hair Oils',
    price: 44.00,
    isEco: true,
    rating: 4.6,
    reviewCount: 39,
    images: [
      'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=800&q=80'
    ],
    shortDescription: 'Nourishing scalp treatment oil with Rosemary oil, Argan, and Biotin to strengthen roots.',
    description: 'Revitalize dry scalp and dull strands. Infused with organic rosemary essential oil and biotin, this light hair treatment reduces shedding while adding glass-like shine.',
    sizes: [
      { id: '100ml', label: '100 ml / 3.4 fl. oz.', price: 44.00 }
    ],
    skinTypes: ['All'],
    concerns: ['Hydration'],
    ingredients: ['Cold-Pressed Argan Oil', 'Rosemary Leaf Extract', 'Biotin', 'Peppermint Oil'],
    howToUse: 'Section dry hair. Apply a full dropper across scalp. Massage gently and leave in for 20 minutes before washing.',
    stock: 35,
    reviews: []
  }
];
