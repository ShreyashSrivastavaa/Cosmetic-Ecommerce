import React, { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal, Grid, List, RotateCcw, X, Star } from 'lucide-react';
import { PRODUCTS, Product } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { ProductCard } from '../components/ProductCard';

interface CatalogViewProps {
  initialCategory?: string;
  onQuickView: (product: Product) => void;
  onSelectProduct: (productId: string) => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({ initialCategory = '', onQuickView, onSelectProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedSkinTypes, setSelectedSkinTypes] = useState<string[]>([]);
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(200);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const BRANDS = ['Aura Botanicals', 'Aura Atelier', 'Maison Aura', 'Aura Rituals', 'Aura Hair'];
  const SKIN_TYPES = ['Oily', 'Dry', 'Combination', 'Sensitive'];
  const CONCERNS = ['Acne', 'Anti-aging', 'Hydration', 'Brightening', 'Redness'];

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleSkinType = (type: string) => {
    setSelectedSkinTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const toggleConcern = (concern: string) => {
    setSelectedConcerns((prev) =>
      prev.includes(concern) ? prev.filter((c) => c !== concern) : [...prev, concern]
    );
  };

  const handleResetFilters = () => {
    setSelectedCategory('');
    setSelectedBrands([]);
    setSelectedSkinTypes([]);
    setSelectedConcerns([]);
    setMaxPrice(200);
    setMinRating(0);
    setSortBy('popular');
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (selectedCategory && p.category !== selectedCategory) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (p.price > maxPrice) return false;
      if (minRating > 0 && p.rating < minRating) return false;
      if (selectedSkinTypes.length > 0) {
        const matchesSkin = selectedSkinTypes.some((st) => p.skinTypes.includes(st));
        if (!matchesSkin) return false;
      }
      if (selectedConcerns.length > 0) {
        const matchesConcern = selectedConcerns.some((c) => p.concerns.includes(c));
        if (!matchesConcern) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return (b.reviewCount) - (a.reviewCount); // default popular
    });
  }, [selectedCategory, selectedBrands, selectedSkinTypes, selectedConcerns, maxPrice, minRating, sortBy]);

  return (
    <div className="section-padding" style={{ paddingTop: '2rem' }}>
      <div className="container">
        
        {/* Page Header Breadcrumb & Title */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
            Home / Shop Collection {selectedCategory && `/ ${selectedCategory.toUpperCase()}`}
          </div>
          <h1 className="title-md" style={{ fontFamily: 'var(--font-serif)' }}>
            {selectedCategory
              ? CATEGORIES.find((c) => c.slug === selectedCategory)?.name || 'Cosmetic Collection'
              : 'All Cosmetic Products'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Explore our clinically proven organic beauty formulations and luxury skin care.
          </p>
        </div>

        {/* Catalog Control Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1rem 1.25rem',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-light)',
            marginBottom: '2rem',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="btn btn-secondary btn-sm"
          >
            <SlidersHorizontal size={16} /> Filters ({selectedBrands.length + selectedSkinTypes.length + selectedConcerns.length + (selectedCategory ? 1 : 0)})
          </button>

          <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>
            Showing <strong>{filteredProducts.length}</strong> products
          </div>

          {/* Sort Dropdown & View Mode Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  padding: '0.4rem 0.8rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)',
                  backgroundColor: 'var(--bg-primary)',
                  color: 'var(--text-primary)',
                  fontWeight: 600
                }}
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated (★ 5.0)</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>

            <div style={{ display: 'flex', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              <button
                onClick={() => setViewMode('grid')}
                style={{
                  padding: '0.4rem 0.6rem',
                  backgroundColor: viewMode === 'grid' ? 'var(--accent-gold)' : 'var(--bg-secondary)',
                  color: viewMode === 'grid' ? '#121113' : 'var(--text-primary)'
                }}
              >
                <Grid size={16} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                style={{
                  padding: '0.4rem 0.6rem',
                  backgroundColor: viewMode === 'list' ? 'var(--accent-gold)' : 'var(--bg-secondary)',
                  color: viewMode === 'list' ? '#121113' : 'var(--text-primary)'
                }}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Main Grid & Sidebar Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '2.5rem' }} className="catalog-grid-layout">
          
          {/* Sidebar Filters */}
          <aside style={{ backgroundColor: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', height: 'fit-content' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-light)' }}>
              <h3 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-serif)' }}>Refine Products</h3>
              <button onClick={handleResetFilters} style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', gap: '0.3rem', fontWeight: 600 }}>
                <RotateCcw size={12} /> Reset
              </button>
            </div>

            {/* Category Filter */}
            <div style={{ marginBottom: '1.5rem' }}>
              <label className="form-label" style={{ fontWeight: 700, marginBottom: '0.6rem' }}>Categories</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <button
                  onClick={() => setSelectedCategory('')}
                  style={{
                    textAlign: 'left',
                    fontSize: '0.85rem',
                    fontWeight: selectedCategory === '' ? 700 : 400,
                    color: selectedCategory === '' ? 'var(--accent-gold)' : 'var(--text-secondary)'
                  }}
                >
                  All Categories ({PRODUCTS.length})
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.slug)}
                    style={{
                      textAlign: 'left',
                      fontSize: '0.85rem',
                      fontWeight: selectedCategory === cat.slug ? 700 : 400,
                      color: selectedCategory === cat.slug ? 'var(--accent-gold)' : 'var(--text-secondary)'
                    }}
                  >
                    {cat.name} ({cat.itemCount})
                  </button>
                ))}
              </div>
            </div>

            {/* Price Slider Filter */}
            <div style={{ marginBottom: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
              <label className="form-label" style={{ fontWeight: 700, marginBottom: '0.6rem', display: 'flex', justifyContent: 'space-between' }}>
                <span>Max Price:</span>
                <span style={{ color: 'var(--accent-gold)' }}>${maxPrice}</span>
              </label>
              <input
                type="range"
                min="20"
                max="200"
                step="5"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-gold)' }}
              />
            </div>

            {/* Brand Filter */}
            <div style={{ marginBottom: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
              <label className="form-label" style={{ fontWeight: 700, marginBottom: '0.6rem' }}>Brand</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {BRANDS.map((b) => (
                  <label key={b} style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(b)}
                      onChange={() => toggleBrand(b)}
                      style={{ accentColor: 'var(--accent-gold)' }}
                    />
                    {b}
                  </label>
                ))}
              </div>
            </div>

            {/* Skin Type Filter */}
            <div style={{ marginBottom: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
              <label className="form-label" style={{ fontWeight: 700, marginBottom: '0.6rem' }}>Skin Type</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {SKIN_TYPES.map((st) => (
                  <label key={st} style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                    <input
                      type="checkbox"
                      checked={selectedSkinTypes.includes(st)}
                      onChange={() => toggleSkinType(st)}
                      style={{ accentColor: 'var(--accent-gold)' }}
                    />
                    {st} Skin
                  </label>
                ))}
              </div>
            </div>

            {/* Concerns Filter */}
            <div style={{ marginBottom: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
              <label className="form-label" style={{ fontWeight: 700, marginBottom: '0.6rem' }}>Skin Concern</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {CONCERNS.map((c) => (
                  <label key={c} style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                    <input
                      type="checkbox"
                      checked={selectedConcerns.includes(c)}
                      onChange={() => toggleConcern(c)}
                      style={{ accentColor: 'var(--accent-gold)' }}
                    />
                    {c}
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Results Grid */}
          <div>
            {filteredProducts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '4rem 2rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                <Filter size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.5 }} />
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>No products match your selected filters</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                  Try relaxing your price constraints or clearing active skin concern filters.
                </p>
                <button onClick={handleResetFilters} className="btn btn-primary">
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(250px, 1fr))' : '1fr',
                  gap: '1.75rem'
                }}
              >
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={onQuickView}
                    onSelectProduct={onSelectProduct}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 899px) {
          .catalog-grid-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
