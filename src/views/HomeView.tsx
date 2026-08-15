import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Star, Award, ShieldCheck, Heart, Eye, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS, Product } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { BLOG_POSTS } from '../data/blogs';

interface HomeViewProps {
  onNavigate: (view: string, param?: string) => void;
  onQuickView: (product: Product) => void;
  onSelectProduct: (productId: string) => void;
}

const HERO_SLIDES = [
  {
    id: 1,
    title: 'The Art of Glass Skin Radiance',
    subtitle: 'COSMETIC INNOVATION BACKED BY NATURE',
    description: 'Infused with cold-pressed rosehip seed oil and 10% Niacinamide to restore cellular luminescence.',
    ctaText: 'Shop Youth Elixir',
    category: 'skincare',
    bgImage: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1600&q=80'
  },
  {
    id: 2,
    title: 'Velvet Silk Satin Makeup',
    subtitle: 'BREATHABLE 16-HOUR WEAR',
    description: 'Ultra-lightweight formulations that blur imperfections while feeding skin botanical ceramides.',
    ctaText: 'Discover Foundation Shades',
    category: 'makeup',
    bgImage: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1600&q=80'
  },
  {
    id: 3,
    title: 'Artisanal Niche Fragrances',
    subtitle: 'EAU DE PARFUM COLLECTION',
    description: 'Enchanting compositions of dark amber, vanilla orchid, and wild damask rose.',
    ctaText: 'Explore Perfumes',
    category: 'fragrance',
    bgImage: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1600&q=80'
  }
];

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onQuickView, onSelectProduct }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured || p.isBestseller).slice(0, 4);

  return (
    <div>
      {/* Hero Section Carousel */}
      <section style={{ position: 'relative', height: '82vh', minHeight: '520px', overflow: 'hidden', backgroundColor: 'var(--plum-dark)' }}>
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            style={{
              position: 'absolute',
              inset: 0,
              opacity: idx === currentSlide ? 1 : 0,
              transition: 'opacity 0.8s ease-in-out',
              pointerEvents: idx === currentSlide ? 'auto' : 'none'
            }}
          >
            {/* Background Image with Dark Overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `linear-gradient(to right, rgba(18, 17, 19, 0.85) 0%, rgba(18, 17, 19, 0.4) 60%, rgba(18, 17, 19, 0.2) 100%), url(${slide.bgImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            />

            {/* Slide Content */}
            <div className="container" style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center' }}>
              <div style={{ maxWidth: '620px', color: '#FAF7F2' }}>
                <span className="sub-title" style={{ color: 'var(--accent-gold)' }}>
                  <Sparkles size={14} style={{ display: 'inline', marginRight: '0.4rem' }} />
                  {slide.subtitle}
                </span>

                <h1 className="title-lg" style={{ fontFamily: 'var(--font-serif)', color: '#FAF7F2', marginBottom: '1.25rem' }}>
                  {slide.title}
                </h1>

                <p style={{ fontSize: '1.1rem', color: 'rgba(250, 247, 242, 0.85)', lineHeight: 1.6, marginBottom: '2rem' }}>
                  {slide.description}
                </p>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => onNavigate('catalog', slide.category)}
                    className="btn btn-primary btn-lg"
                  >
                    {slide.ctaText} <ArrowRight size={18} />
                  </button>
                  <button
                    onClick={() => onNavigate('quiz')}
                    className="btn btn-secondary btn-lg"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)', color: '#FFF', borderColor: 'rgba(255, 255, 255, 0.3)' }}
                  >
                    Take Beauty Quiz
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slide Indicators & Navigation Controls */}
        <div style={{ position: 'absolute', bottom: '2rem', right: '3rem', display: 'flex', alignItems: 'center', gap: '0.75rem', zIndex: 10 }}>
          <button
            onClick={() => setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1))}
            style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.4)', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <ChevronLeft size={20} />
          </button>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {HERO_SLIDES.map((_, i) => (
              <span
                key={i}
                onClick={() => setCurrentSlide(i)}
                style={{
                  width: i === currentSlide ? '28px' : '8px',
                  height: '8px',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: i === currentSlide ? 'var(--accent-gold)' : 'rgba(255,255,255,0.4)',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
              />
            ))}
          </div>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
            style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.4)', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </section>

      {/* Skin Quiz Teaser Banner */}
      <section style={{ backgroundColor: 'var(--bg-tertiary)', padding: '2.5rem 0', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--gold-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#121113' }}>
              <Sparkles size={28} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-serif)', color: 'var(--text-primary)' }}>
                Not Sure What Your Skin Needs?
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Answer 3 quick questions to receive a custom botanical regimen designed by dermatologists.
              </p>
            </div>
          </div>
          <button onClick={() => onNavigate('quiz')} className="btn btn-primary">
            Start 60-Second Skin Quiz →
          </button>
        </div>
      </section>

      {/* Category Showcase Grid */}
      <section className="section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
            <span className="sub-title">CURATED ESSENTIALS</span>
            <h2 className="title-md">Explore Our Product Categories</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Formulated without parabens, sulfates, or artificial fragrances. Pure organic beauty.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                onClick={() => onNavigate('catalog', cat.slug)}
                style={{
                  position: 'relative',
                  height: '320px',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'transform 0.4s ease, box-shadow 0.4s ease'
                }}
                className="category-card"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 60%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '1.5rem',
                    color: 'white'
                  }}
                >
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-gold)', fontWeight: 600 }}>
                    {cat.itemCount} Items
                  </span>
                  <h3 style={{ fontSize: '1.35rem', color: 'white', fontFamily: 'var(--font-serif)', marginBottom: '0.2rem' }}>
                    {cat.name}
                  </h3>
                  <span style={{ fontSize: '0.85rem', opacity: 0.85, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    Discover Collection →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Bestsellers Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
        <div className="container">
          <div className="flex-between" style={{ marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="sub-title">MOST LOVED FORMULATIONS</span>
              <h2 className="title-md">Iconic Bestsellers</h2>
            </div>
            <button onClick={() => onNavigate('catalog')} className="btn btn-outline">
              Shop All Bestsellers <ArrowRight size={16} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '2rem' }}>
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials Carousel */}
      <section className="section-padding">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
            <span className="sub-title">REAL REVIEWS & RESULTS</span>
            <h2 className="title-md">What Beauty Lovers Say</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="glass-card" style={{ padding: '2rem' }}>
              <div className="stars-rating" style={{ marginBottom: '1rem' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#F59E0B" color="#F59E0B" />
                ))}
              </div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>"My skin has never felt softer!"</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                "The Celestial Youth Elixir completely erased my stubborn dry patches in a week. I get compliments on my glass skin daily now."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                  alt="Reviewer"
                  style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Elena Rostova</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--emerald-green)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                    <CheckCircle2 size={12} /> Verified Purchase
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '2rem' }}>
              <div className="stars-rating" style={{ marginBottom: '1rem' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#F59E0B" color="#F59E0B" />
                ))}
              </div>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>"Flawless foundation match"</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                "The Velvet Silk foundation feels completely weightless. It gives medium coverage without clogging my acne-prone pores."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <img
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80"
                  alt="Reviewer"
                  style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Chloe Bennett</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--emerald-green)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                    <CheckCircle2 size={12} /> Verified Purchase
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beauty Journal Blog Highlights */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-tertiary)' }}>
        <div className="container">
          <div className="flex-between" style={{ marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="sub-title">BEAUTY JOURNAL</span>
              <h2 className="title-md">Skincare Tips & Science</h2>
            </div>
            <button onClick={() => onNavigate('blog')} className="btn btn-secondary">
              Read All Articles →
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {BLOG_POSTS.map((post) => (
              <div
                key={post.id}
                onClick={() => onNavigate('blog', post.slug)}
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-sm)',
                  cursor: 'pointer',
                  transition: 'transform 0.3s'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-4px)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                <img src={post.image} alt={post.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                    {post.category} • {post.readTime}
                  </div>
                  <h3 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-serif)', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                    {post.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {post.excerpt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
