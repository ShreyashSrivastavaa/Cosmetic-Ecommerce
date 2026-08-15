import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, User, Sun, Moon, Sparkles, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES } from '../data/categories';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onNavigate: (view: string, param?: string) => void;
  activeView: string;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSearch, onOpenCart, onNavigate, activeView }) => {
  const { totalItemsCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { theme, toggleTheme } = useTheme();
  const { isLoggedIn, user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 900,
        backgroundColor: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border-light)',
        backdropFilter: 'blur(12px)',
        transition: 'background-color 0.3s'
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>
        
        {/* Brand Logo */}
        <div
          onClick={() => onNavigate('home')}
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            background: 'var(--gold-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#121113'
          }}>
            <Sparkles size={22} />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--text-primary)' }}>
              AURA LUXE
            </div>
            <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.25em', color: 'var(--accent-gold)', fontWeight: 600 }}>
              Organic Beauty
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav style={{ display: 'none' }} className="desktop-nav">
          <ul style={{ display: 'flex', alignItems: 'center', gap: '2rem', listStyle: 'none' }}>
            <li>
              <button
                onClick={() => onNavigate('home')}
                style={{
                  fontWeight: activeView === 'home' ? 700 : 500,
                  color: activeView === 'home' ? 'var(--accent-gold)' : 'var(--text-primary)',
                  fontSize: '0.95rem'
                }}
              >
                Home
              </button>
            </li>

            {/* Product Dropdown */}
            <li style={{ position: 'relative' }} onMouseEnter={() => setDropdownOpen(true)} onMouseLeave={() => setDropdownOpen(false)}>
              <button
                onClick={() => onNavigate('catalog')}
                style={{
                  fontWeight: activeView === 'catalog' ? 700 : 500,
                  color: activeView === 'catalog' ? 'var(--accent-gold)' : 'var(--text-primary)',
                  fontSize: '0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                Shop Collection <ChevronDown size={14} />
              </button>

              {dropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    width: '260px',
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-lg)',
                    border: '1px solid var(--border-light)',
                    padding: '0.75rem 0',
                    zIndex: 100
                  }}
                >
                  <div style={{ padding: '0.5rem 1rem', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--accent-gold)', letterSpacing: '0.05em' }}>
                    Product Categories
                  </div>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        onNavigate('catalog', cat.slug);
                        setDropdownOpen(false);
                      }}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '0.5rem 1.25rem',
                        fontSize: '0.9rem',
                        color: 'var(--text-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        transition: 'background-color 0.2s'
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      <span>{cat.name}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({cat.itemCount})</span>
                    </button>
                  ))}
                </div>
              )}
            </li>

            <li>
              <button
                onClick={() => onNavigate('quiz')}
                style={{
                  fontWeight: activeView === 'quiz' ? 700 : 500,
                  color: activeView === 'quiz' ? 'var(--accent-gold)' : 'var(--text-primary)',
                  fontSize: '0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem'
                }}
              >
                <Sparkles size={14} style={{ color: 'var(--accent-gold)' }} /> Beauty Quiz
              </button>
            </li>

            <li>
              <button
                onClick={() => onNavigate('blog')}
                style={{
                  fontWeight: activeView === 'blog' ? 700 : 500,
                  color: activeView === 'blog' ? 'var(--accent-gold)' : 'var(--text-primary)',
                  fontSize: '0.95rem'
                }}
              >
                Beauty Journal
              </button>
            </li>

            <li>
              <button
                onClick={() => onNavigate('about')}
                style={{
                  fontWeight: activeView === 'about' ? 700 : 500,
                  color: activeView === 'about' ? 'var(--accent-gold)' : 'var(--text-primary)',
                  fontSize: '0.95rem'
                }}
              >
                Our Story
              </button>
            </li>
          </ul>
        </nav>

        {/* Header Right Action Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          
          {/* Search Toggle */}
          <button
            onClick={onOpenSearch}
            style={{ color: 'var(--text-primary)', padding: '0.5rem' }}
            aria-label="Search"
          >
            <Search size={20} />
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            style={{ color: 'var(--text-primary)', padding: '0.5rem' }}
            aria-label="Toggle Dark Mode"
          >
            {theme === 'dark' ? <Sun size={20} style={{ color: 'var(--accent-gold)' }} /> : <Moon size={20} />}
          </button>

          {/* Wishlist Icon */}
          <button
            onClick={() => onNavigate('account', 'wishlist')}
            style={{ position: 'relative', color: 'var(--text-primary)', padding: '0.5rem' }}
            aria-label="Wishlist"
          >
            <Heart size={20} />
            {wishlistCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '2px',
                  right: '2px',
                  backgroundColor: 'var(--rose-accent)',
                  color: 'white',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  borderRadius: '50%',
                  width: '16px',
                  height: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Icon */}
          <button
            onClick={onOpenCart}
            style={{ position: 'relative', color: 'var(--text-primary)', padding: '0.5rem' }}
            aria-label="Shopping Cart"
          >
            <ShoppingBag size={20} />
            {totalItemsCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '2px',
                  right: '2px',
                  background: 'var(--gold-gradient)',
                  color: '#121113',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  borderRadius: '50%',
                  width: '18px',
                  height: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {totalItemsCount}
              </span>
            )}
          </button>

          {/* Account Icon */}
          <button
            onClick={() => onNavigate(isLoggedIn ? 'account' : 'login')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              color: 'var(--text-primary)',
              padding: '0.4rem 0.8rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--border-light)'
            }}
          >
            <User size={18} />
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }} className="desktop-nav-inline">
              {isLoggedIn && user ? user.firstName : 'Account'}
            </span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ color: 'var(--text-primary)', display: 'block' }}
            className="mobile-hamburger"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .desktop-nav { display: block !important; }
          .desktop-nav-inline { display: inline !important; }
          .mobile-hamburger { display: none !important; }
        }
        @media (max-width: 899px) {
          .desktop-nav-inline { display: none !important; }
        }
      `}</style>
    </header>
  );
};
