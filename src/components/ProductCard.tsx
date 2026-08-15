import React from 'react';
import { Star, Heart, Eye, ShoppingBag, Sparkles } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onSelectProduct: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView, onSelectProduct }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const isLiked = isInWishlist(product.id);

  return (
    <div
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-light)',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        transition: 'transform var(--transition-normal), box-shadow var(--transition-normal)'
      }}
      className="product-card-container"
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
      }}
    >
      {/* Product Image Area */}
      <div
        style={{
          position: 'relative',
          paddingTop: '100%', // 1:1 square image
          overflow: 'hidden',
          backgroundColor: 'var(--bg-tertiary)',
          cursor: 'pointer'
        }}
        onClick={() => onSelectProduct(product.id)}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
          }}
        />

        {/* Badges Overlay */}
        <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', zIndex: 2 }}>
          {product.discountPercent && (
            <span className="badge badge-sale">-{product.discountPercent}% OFF</span>
          )}
          {product.isNew && <span className="badge badge-new">New Release</span>}
          {product.isBestseller && <span className="badge badge-gold">Bestseller</span>}
          {product.isEco && <span className="badge badge-eco">Cruelty-Free</span>}
        </div>

        {/* Wishlist Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          style={{
            position: 'absolute',
            top: '0.75rem',
            right: '0.75rem',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.85)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-sm)',
            cursor: 'pointer',
            zIndex: 2,
            transition: 'transform 0.2s'
          }}
          aria-label="Add to Wishlist"
        >
          <Heart size={18} fill={isLiked ? 'var(--rose-accent)' : 'none'} color={isLiked ? 'var(--rose-accent)' : '#1C1917'} />
        </button>

        {/* Quick View Button Overlay */}
        <div
          style={{
            position: 'absolute',
            bottom: '0.75rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 2,
            width: '85%'
          }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="btn btn-secondary btn-sm"
            style={{
              width: '100%',
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(4px)',
              fontSize: '0.8rem'
            }}
          >
            <Eye size={14} /> Quick View
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, marginBottom: '0.25rem' }}>
          {product.brand}
        </div>

        <h3
          onClick={() => onSelectProduct(product.id)}
          style={{
            fontSize: '1rem',
            fontFamily: 'var(--font-sans)',
            fontWeight: 600,
            color: 'var(--text-primary)',
            lineHeight: 1.3,
            marginBottom: '0.5rem',
            cursor: 'pointer',
            minHeight: '2.6em',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {product.name}
        </h3>

        {/* Rating Stars & Count */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
          <div className="stars-rating">
            <Star size={14} fill="#F59E0B" color="#F59E0B" />
            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{product.rating}</span>
          </div>
          <span>({product.reviewCount} reviews)</span>
        </div>

        {/* Shade Swatches Preview */}
        {product.shades && product.shades.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Shades:</span>
            {product.shades.slice(0, 4).map((s) => (
              <span
                key={s.id}
                title={s.name}
                style={{
                  width: '14px',
                  height: '14px',
                  borderRadius: '50%',
                  backgroundColor: s.hex,
                  border: '1px solid rgba(0,0,0,0.15)',
                  display: 'inline-block'
                }}
              />
            ))}
            {product.shades.length > 4 && (
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>+{product.shades.length - 4}</span>
            )}
          </div>
        )}

        {/* Price & Add to Bag CTA */}
        <div style={{ marginTop: 'auto', paddingTop: '0.75rem', borderTop: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textDecoration: 'line-through', marginLeft: '0.4rem' }}>
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            onClick={() => addToCart(product, 1, product.sizes ? product.sizes[0] : undefined, product.shades ? product.shades[0] : undefined)}
            className="btn btn-primary btn-sm"
            style={{ padding: '0.4rem 0.75rem' }}
          >
            <ShoppingBag size={14} /> Add
          </button>
        </div>
      </div>
    </div>
  );
};
