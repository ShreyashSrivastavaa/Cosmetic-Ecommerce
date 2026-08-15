export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'the-ultimate-glass-skin-guide',
    title: 'The Science Behind Glass Skin: 5 Botanical Ingredients You Need',
    excerpt: 'Discover how layering Niacinamide, Hyaluronic Acid, and Squalane can give you luminous, crystal-clear skin without heavy makeup.',
    content: `
      <p>Achieving the coveted "glass skin" look isn't about hiding imperfections under foundation—it's about building a deeply hydrated, healthy skin barrier that naturally reflects light.</p>
      <h3>1. Niacinamide (Vitamin B3)</h3>
      <p>Niacinamide works at a cellular level to refine pore size, soothe redness, and suppress excess melanin transfer to brighten dark spots.</p>
      <h3>2. Triple-Molecular Hyaluronic Acid</h3>
      <p>Not all hyaluronic acids are created equal. Multi-weight hyaluronic molecules penetrate both the surface epidermis and deeper dermal layers to plump skin from within.</p>
      <h3>3. Plant-Derived Squalane</h3>
      <p>Mimicking skin's natural sebum, olive-derived squalane seals in moisture without clogging pores or leaving a greasy residue.</p>
    `,
    category: 'Skincare Science',
    author: 'Dr. Evelyn Vance, Dermatologist',
    date: 'August 12, 2026',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'blog-2',
    slug: 'clean-beauty-myth-busting',
    title: 'Clean Beauty & Cruelty-Free: What Do These Badges Really Mean?',
    excerpt: 'Navigating cosmetics labels can be confusing. Here is your definitive checklist for non-toxic, ethically sourced skincare.',
    content: `
      <p>With thousands of products claiming to be "clean," understanding ingredient transparency is essential for conscious beauty lovers.</p>
      <p>At Aura Luxe, we ensure 100% Leaping Bunny certified cruelty-free formulations, zero parabens, zero synthetic sulfates, and 100% recyclable glass packaging.</p>
    `,
    category: 'Clean Beauty',
    author: 'Claire Montrose',
    date: 'August 04, 2026',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'blog-3',
    slug: 'facial-gua-sha-technique-guide',
    title: 'How to Master Facial Gua Sha Massage for Lymphatic Drainage',
    excerpt: 'Learn the exact stroke angles and pressure points to depuff your face, sculpt your jawline, and relieve stress.',
    content: `
      <p>Gua Sha is an ancient East Asian healing technique that involves gently gliding a smooth jade or rose quartz stone across skin curves.</p>
      <p>Always start with 3-4 drops of facial oil to create slip and prevent pulling sensitive skin.</p>
    `,
    category: 'Rituals & Tools',
    author: 'Mei-Ling Zhou, Wellness Specialist',
    date: 'July 29, 2026',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80'
  }
];
