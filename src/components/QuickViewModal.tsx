import React, { useState } from 'react';
import { X, Star, Heart, ShoppingBag, Check, ShieldCheck } from 'lucide-react';
import { Product, ProductVariantSize, ProductVariantShade } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onSelectProduct: (productId: string) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose, onSelectProduct }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedSize, setSelectedSize] = useState<ProductVariantSize | undefined>(
    product?.sizes ? product.sizes[0] : undefined
  );
  const [selectedShade, setSelectedShade] = useState<ProductVariantShade | undefined>(
    product?.shades ? product.shades[0] : undefined
  );
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const isLiked = isInWishlist(product.id);
  const currentPrice = selectedSize ? selectedSize.price : product.price;

  const handleAddToCart = () => {
    addToCart(product, qty, selectedSize, selectedShade);
    onClose();
  };

  return (
    <div className="modal-overlay active" onClick={onClose}>
      <div
        className="modal-container"
        style={{ width: '850px', padding: 0, overflow: 'hidden' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            zIndex: 10,
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: 'var(--bg-tertiary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-primary)'
          }}
        >
          <X size={18} />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          {/* Product Image */}
          <div style={{ backgroundColor: 'var(--bg-tertiary)', height: '480px', position: 'relative' }}>
            <img
              src={product.images[0]}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Details Column */}
          <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', maxHeight: '480px', overflowY: 'auto' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em' }}>
              {product.brand}
            </div>

            <h2 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-serif)', marginBottom: '0.5rem' }}>
              {product.name}
            </h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.85rem' }}>
              <div className="stars-rating">
                <Star size={14} fill="#F59E0B" color="#F59E0B" />
                <span style={{ fontWeight: 600 }}>{product.rating}</span>
              </div>
              <span style={{ color: 'var(--text-muted)' }}>({product.reviewCount} reviews)</span>
            </div>

            <div style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem' }}>
              ${currentPrice.toFixed(2)}
              {product.originalPrice && (
                <span style={{ fontSize: '1rem', color: 'var(--text-muted)', textDecoration: 'line-through', marginLeft: '0.5rem' }}>
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
              {product.shortDescription}
            </p>

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div style={{ marginBottom: '1rem' }}>
                <label className="form-label">Select Volume / Size:</label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {product.sizes.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedSize(s)}
                      style={{
                        padding: '0.4rem 0.8rem',
                        borderRadius: 'var(--radius-md)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        border: selectedSize?.id === s.id ? '2px solid var(--accent-gold)' : '1px solid var(--border-light)',
                        backgroundColor: selectedSize?.id === s.id ? 'rgba(197, 155, 39, 0.1)' : 'var(--bg-secondary)',
                        color: selectedSize?.id === s.id ? 'var(--accent-gold)' : 'var(--text-primary)'
                      }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Shade Swatch Selector */}
            {product.shades && product.shades.length > 0 && (
              <div style={{ marginBottom: '1.25rem' }}>
                <label className="form-label">Select Shade: {selectedShade?.name}</label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {product.shades.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedShade(s)}
                      title={s.name}
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        backgroundColor: s.hex,
                        border: selectedShade?.id === s.id ? '3px solid var(--accent-gold)' : '2px solid white',
                        boxShadow: 'var(--shadow-sm)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {selectedShade?.id === s.id && <Check size={14} color="#FFF" style={{ filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.5))' }} />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Actions: Quantity + Add Button */}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'auto', paddingTop: '1rem' }}>
              <button
                onClick={handleAddToCart}
                className="btn btn-primary"
                style={{ flex: 1 }}
              >
                <ShoppingBag size={18} /> Add to Bag
              </button>
              <button
                onClick={() => toggleWishlist(product)}
                className="btn btn-secondary"
                style={{ width: '48px', padding: 0 }}
              >
                <Heart size={20} fill={isLiked ? 'var(--rose-accent)' : 'none'} color={isLiked ? 'var(--rose-accent)' : 'var(--text-primary)'} />
              </button>
            </div>

            <button
              onClick={() => {
                onClose();
                onSelectProduct(product.id);
              }}
              style={{
                marginTop: '1rem',
                textAlign: 'center',
                fontSize: '0.85rem',
                color: 'var(--accent-gold)',
                fontWeight: 600,
                textDecoration: 'underline'
              }}
            >
              View Full Product Specifications & Customer Reviews →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
