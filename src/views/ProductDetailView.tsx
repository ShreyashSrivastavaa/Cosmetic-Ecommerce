import React, { useState } from 'react';
import { Star, Heart, ShoppingBag, Check, ShieldCheck, Truck, RotateCcw, Share2, Sparkles, MessageSquare, ThumbsUp, X } from 'lucide-react';
import { PRODUCTS, Product, ProductReview, ProductVariantSize, ProductVariantShade } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailViewProps {
  productId: string;
  onQuickView: (product: Product) => void;
  onSelectProduct: (id: string) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({ productId, onQuickView, onSelectProduct }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { showToast } = useToast();

  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<ProductVariantSize | undefined>(
    product.sizes ? product.sizes[0] : undefined
  );
  const [selectedShade, setSelectedShade] = useState<ProductVariantShade | undefined>(
    product.shades ? product.shades[0] : undefined
  );
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'usage' | 'reviews' | 'shipping'>('desc');
  const [is360Active, setIs360Active] = useState(false);
  const [spinFrame, setSpinFrame] = useState(0);
  const [showReviewModal, setShowReviewModal] = useState(false);

  // New review state
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewTitle, setNewReviewTitle] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');

  const isLiked = isInWishlist(product.id);
  const currentPrice = selectedSize ? selectedSize.price : product.price;

  const handleAddToCart = () => {
    addToCart(product, qty, selectedSize, selectedShade);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Product link copied to clipboard!', 'info');
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor || !newReviewTitle || !newReviewComment) {
      showToast('Please fill out all review fields.', 'error');
      return;
    }
    const createdReview: ProductReview = {
      id: `rev-${Date.now()}`,
      author: newReviewAuthor,
      rating: newReviewRating,
      date: new Date().toISOString().split('T')[0],
      title: newReviewTitle,
      comment: newReviewComment,
      verified: true,
      helpfulCount: 0
    };
    product.reviews.unshift(createdReview);
    showToast('Thank you! Your verified review has been submitted.', 'success');
    setShowReviewModal(false);
    setNewReviewAuthor('');
    setNewReviewTitle('');
    setNewReviewComment('');
  };

  const relatedProducts = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="section-padding" style={{ paddingTop: '2rem' }}>
      <div className="container">
        
        {/* Breadcrumb */}
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          Home / {product.category.toUpperCase()} / <strong>{product.name}</strong>
        </div>

        {/* Product Top Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', marginBottom: '4rem' }} className="pd-grid-layout">
          
          {/* Image Gallery Column */}
          <div>
            <div style={{ position: 'relative', width: '100%', height: '480px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', marginBottom: '1rem' }}>
              
              {/* 360 Spin Mode Simulation */}
              {is360Active && product.angles360 ? (
                <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <img
                    src={product.angles360[spinFrame % product.angles360.length]}
                    alt="360 View"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{ position: 'absolute', bottom: '1rem', background: 'rgba(0,0,0,0.7)', color: 'white', padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Sparkles size={14} style={{ color: 'var(--accent-gold)' }} />
                    Interactive 360° View Frame {spinFrame + 1}
                  </div>
                </div>
              ) : (
                <img
                  src={product.images[activeImageIndex]}
                  alt={product.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              )}

              {/* Badges */}
              <div style={{ position: 'absolute', top: '1rem', left: '1rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {product.discountPercent && <span className="badge badge-sale">-{product.discountPercent}% OFF</span>}
                {product.isEco && <span className="badge badge-eco">Organic Botanical</span>}
              </div>

              {/* 360 View Toggle Button */}
              {product.angles360 && (
                <button
                  onClick={() => {
                    setIs360Active(!is360Active);
                    if (!is360Active) setSpinFrame(0);
                  }}
                  className="btn btn-secondary btn-sm"
                  style={{ position: 'absolute', bottom: '1rem', right: '1rem', backgroundColor: 'rgba(255,255,255,0.9)' }}
                >
                  <RotateCcw size={14} /> {is360Active ? 'Exit 360°' : '360° Spin View'}
                </button>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto' }}>
              {product.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`Thumbnail ${i}`}
                  onClick={() => {
                    setIs360Active(false);
                    setActiveImageIndex(i);
                  }}
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: 'var(--radius-md)',
                    objectFit: 'cover',
                    cursor: 'pointer',
                    border: activeImageIndex === i && !is360Active ? '2px solid var(--accent-gold)' : '1px solid var(--border-light)',
                    opacity: activeImageIndex === i && !is360Active ? 1 : 0.7
                  }}
                />
              ))}
            </div>
          </div>

          {/* Product Purchase Information Panel */}
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700, marginBottom: '0.4rem' }}>
              {product.brand}
            </div>

            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
              {product.name}
            </h1>

            {/* Ratings & SKU */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem', fontSize: '0.85rem', flexWrap: 'wrap' }}>
              <div className="stars-rating">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < Math.floor(product.rating) ? '#F59E0B' : 'none'} color="#F59E0B" />
                ))}
                <span style={{ fontWeight: 700, color: 'var(--text-primary)', marginLeft: '0.2rem' }}>{product.rating}</span>
              </div>
              <span style={{ color: 'var(--text-muted)' }}>({product.reviewCount} customer reviews)</span>
              <span style={{ color: 'var(--border-light)' }}>|</span>
              <span style={{ color: 'var(--text-muted)' }}>SKU: {product.sku}</span>
            </div>

            {/* Price Header */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                ${currentPrice.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              <span className="badge badge-gold" style={{ marginLeft: '0.5rem' }}>In Stock & Ready to Ship</span>
            </div>

            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              {product.shortDescription}
            </p>

            {/* Sizes selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div style={{ marginBottom: '1.5rem' }}>
                <label className="form-label" style={{ fontWeight: 700 }}>Select Volume / Size:</label>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  {product.sizes.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedSize(s)}
                      style={{
                        padding: '0.6rem 1.25rem',
                        borderRadius: 'var(--radius-md)',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        border: selectedSize?.id === s.id ? '2px solid var(--accent-gold)' : '1px solid var(--border-light)',
                        backgroundColor: selectedSize?.id === s.id ? 'rgba(197, 155, 39, 0.1)' : 'var(--bg-secondary)',
                        color: selectedSize?.id === s.id ? 'var(--accent-gold)' : 'var(--text-primary)'
                      }}
                    >
                      {s.label} (${s.price.toFixed(2)})
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Shades selector */}
            {product.shades && product.shades.length > 0 && (
              <div style={{ marginBottom: '1.5rem' }}>
                <label className="form-label" style={{ fontWeight: 700 }}>
                  Shade Swatch: <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>{selectedShade?.name}</span>
                </label>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  {product.shades.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedShade(s)}
                      title={s.name}
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        backgroundColor: s.hex,
                        border: selectedShade?.id === s.id ? '3px solid var(--accent-gold)' : '2px solid white',
                        boxShadow: 'var(--shadow-sm)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {selectedShade?.id === s.id && <Check size={16} color="#FFF" style={{ filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.5))' }} />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & CTA Buttons */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-full)', padding: '0.2rem' }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ padding: '0.5rem 1rem', fontSize: '1rem', fontWeight: 700 }}>-</button>
                <span style={{ padding: '0 0.5rem', fontWeight: 600 }}>{qty}</span>
                <button onClick={() => setQty(qty + 1)} style={{ padding: '0.5rem 1rem', fontSize: '1rem', fontWeight: 700 }}>+</button>
              </div>

              <button
                onClick={handleAddToCart}
                className="btn btn-primary btn-lg"
                style={{ flex: 1 }}
              >
                <ShoppingBag size={20} /> Add To Bag (${(currentPrice * qty).toFixed(2)})
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className="btn btn-secondary"
                style={{ width: '52px', padding: 0 }}
                aria-label="Wishlist"
              >
                <Heart size={22} fill={isLiked ? 'var(--rose-accent)' : 'none'} color={isLiked ? 'var(--rose-accent)' : 'var(--text-primary)'} />
              </button>

              <button
                onClick={handleShare}
                className="btn btn-secondary"
                style={{ width: '52px', padding: 0 }}
                title="Share product"
              >
                <Share2 size={20} />
              </button>
            </div>

            {/* Trust Badges */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', padding: '1.25rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem' }}>
                <ShieldCheck size={20} style={{ color: 'var(--accent-gold)' }} />
                <span>100% Authentic Guarantee</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem' }}>
                <Truck size={20} style={{ color: 'var(--accent-gold)' }} />
                <span>Free Express Shipping $75+</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem' }}>
                <RotateCcw size={20} style={{ color: 'var(--accent-gold)' }} />
                <span>30-Day Hassle Free Return</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.85rem' }}>
                <Sparkles size={20} style={{ color: 'var(--accent-gold)' }} />
                <span>Leaping Bunny Cruelty-Free</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs Section */}
        <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', padding: '2.5rem', border: '1px solid var(--border-light)', marginBottom: '4rem' }}>
          
          {/* Tab Controls Header */}
          <div style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '1rem', marginBottom: '2rem', overflowX: 'auto' }}>
            <button
              onClick={() => setActiveTab('desc')}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.15rem',
                fontWeight: activeTab === 'desc' ? 700 : 500,
                color: activeTab === 'desc' ? 'var(--accent-gold)' : 'var(--text-muted)',
                borderBottom: activeTab === 'desc' ? '2px solid var(--accent-gold)' : 'none',
                paddingBottom: '0.5rem'
              }}
            >
              Description & Benefits
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.15rem',
                fontWeight: activeTab === 'specs' ? 700 : 500,
                color: activeTab === 'specs' ? 'var(--accent-gold)' : 'var(--text-muted)',
                borderBottom: activeTab === 'specs' ? '2px solid var(--accent-gold)' : 'none',
                paddingBottom: '0.5rem'
              }}
            >
              Full Ingredients & Specs
            </button>
            <button
              onClick={() => setActiveTab('usage')}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.15rem',
                fontWeight: activeTab === 'usage' ? 700 : 500,
                color: activeTab === 'usage' ? 'var(--accent-gold)' : 'var(--text-muted)',
                borderBottom: activeTab === 'usage' ? '2px solid var(--accent-gold)' : 'none',
                paddingBottom: '0.5rem'
              }}
            >
              How to Apply
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.15rem',
                fontWeight: activeTab === 'reviews' ? 700 : 500,
                color: activeTab === 'reviews' ? 'var(--accent-gold)' : 'var(--text-muted)',
                borderBottom: activeTab === 'reviews' ? '2px solid var(--accent-gold)' : 'none',
                paddingBottom: '0.5rem'
              }}
            >
              Customer Reviews ({product.reviews.length})
            </button>
          </div>

          {/* Tab 1: Description */}
          {activeTab === 'desc' && (
            <div>
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {product.description}
              </p>
              <h4 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-serif)', marginBottom: '0.75rem' }}>Targeted Skin Compatibility</h4>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                {product.skinTypes.map((st) => (
                  <span key={st} className="badge badge-gold">{st} Skin</span>
                ))}
                {product.concerns.map((c) => (
                  <span key={c} className="badge badge-eco">{c}</span>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: Ingredients & Specs */}
          {activeTab === 'specs' && (
            <div>
              <h4 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>Active Botanical Ingredients</h4>
              <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                {product.ingredients.map((ing, i) => (
                  <li key={i}>{ing}</li>
                ))}
              </ul>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <strong>Formulation Guarantee:</strong> 100% Free of artificial dyes, parabens, phthalates, synthetic fragrance, and mineral oil.
              </div>
            </div>
          )}

          {/* Tab 3: How to Apply */}
          {activeTab === 'usage' && (
            <div>
              <h4 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>Application Ritual</h4>
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                {product.howToUse}
              </p>
            </div>
          )}

          {/* Tab 4: Customer Reviews */}
          {activeTab === 'reviews' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <div style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {product.rating} <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>out of 5</span>
                  </div>
                  <div className="stars-rating">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} fill={i < Math.floor(product.rating) ? '#F59E0B' : 'none'} color="#F59E0B" />
                    ))}
                  </div>
                </div>

                <button onClick={() => setShowReviewModal(true)} className="btn btn-primary">
                  <MessageSquare size={16} /> Write a Review
                </button>
              </div>

              {/* Reviews List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {product.reviews.map((rev) => (
                  <div key={rev.id} style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-light)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{rev.author}</span>
                        {rev.verified && (
                          <span style={{ fontSize: '0.75rem', color: 'var(--emerald-green)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                            <Check size={12} /> Verified Purchase
                          </span>
                        )}
                      </div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{rev.date}</span>
                    </div>

                    <div className="stars-rating" style={{ marginBottom: '0.4rem' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill={i < rev.rating ? '#F59E0B' : 'none'} color="#F59E0B" />
                      ))}
                    </div>

                    <h5 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.4rem' }}>{rev.title}</h5>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '0.75rem' }}>{rev.comment}</p>

                    <button style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <ThumbsUp size={14} /> Helpful ({rev.helpfulCount})
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Related Products Carousel */}
        {relatedProducts.length > 0 && (
          <div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', marginBottom: '1.5rem' }}>
              Customers Who Bought This Also Loved
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.75rem' }}>
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onQuickView={onQuickView}
                  onSelectProduct={onSelectProduct}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Write Review Modal Overlay */}
      {showReviewModal && (
        <div className="modal-overlay active" onClick={() => setShowReviewModal(false)}>
          <div className="modal-container" style={{ width: '520px' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>Write a Product Review</h3>
              <button onClick={() => setShowReviewModal(false)}><X size={20} /></button>
            </div>

            <form onSubmit={handleAddReview}>
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={newReviewAuthor}
                  onChange={(e) => setNewReviewAuthor(e.target.value)}
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Overall Rating</label>
                <select
                  value={newReviewRating}
                  onChange={(e) => setNewReviewRating(Number(e.target.value))}
                  className="input-field"
                >
                  <option value={5}>★★★★★ 5 Stars (Excellent)</option>
                  <option value={4}>★★★★☆ 4 Stars (Good)</option>
                  <option value={3}>★★★☆☆ 3 Stars (Average)</option>
                  <option value={2}>★★☆☆☆ 2 Stars (Poor)</option>
                  <option value={1}>★☆☆☆☆ 1 Star (Very Poor)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Review Headline / Summary</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Glowing skin in 3 days!"
                  value={newReviewTitle}
                  onChange={(e) => setNewReviewTitle(e.target.value)}
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Detailed Review</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Share your experience with shade match, texture, absorption, and results..."
                  value={newReviewComment}
                  onChange={(e) => setNewReviewComment(e.target.value)}
                  className="input-field"
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 899px) {
          .pd-grid-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
