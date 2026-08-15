// UpscaleTechSolutions Footer Component - Aura Luxe Organic Beauty Theme
import React from 'react';
import { Sparkles, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string, param?: string) => void;
}

// Custom Brand SVG Icons
const LinkedinIcon: React.FC<{ size?: number; color?: string }> = ({ size = 19, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const XIcon: React.FC<{ size?: number; color?: string }> = ({ size = 17, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: 'block' }}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const GithubIcon: React.FC<{ size?: number; color?: string }> = ({ size = 19, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNavClick = (view: string, param?: string) => {
    onNavigate(view, param);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        background: 'linear-gradient(135deg, #F5F1E8 0%, #FAF8F3 100%)',
        color: '#2C2420',
        paddingTop: '4.5rem',
        paddingBottom: '2.5rem',
        borderTop: '3px solid #D4AF37',
        boxShadow: '0 -4px 12px rgba(44, 36, 32, 0.03)',
        fontFamily: 'var(--font-sans)'
      }}
    >
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Main 3-Column Layout matching Specifications */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '3rem',
            paddingBottom: '3.5rem'
          }}
        >
          {/* Column 1: Logo, Description & Social Icons */}
          <div style={{ flex: '1 1 340px', maxWidth: '440px' }}>
            {/* Logo Badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1.25rem' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #D4AF37 0%, #F5D77F 50%, #B8860B 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(212, 175, 55, 0.25)',
                  color: '#2C2420'
                }}
              >
                <Sparkles size={22} style={{ filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.15))' }} />
              </div>
              <span
                style={{
                  color: '#2C2420',
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  letterSpacing: '0.01em',
                  fontFamily: 'var(--font-serif)'
                }}
              >
                UpscaleTechSolutions
              </span>
            </div>

            {/* Description */}
            <p
              style={{
                fontSize: '0.92rem',
                color: '#2C2420',
                lineHeight: 1.65,
                marginBottom: '1.75rem',
                fontWeight: 400,
                maxWidth: '380px'
              }}
            >
              Building modern web experiences, autonomous agentic AI systems, and digital process automation for ambitious enterprises worldwide.
            </p>

            {/* Social Media Buttons */}
            <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'transparent',
                  border: '1.5px solid #D4AF37',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#D4AF37',
                  transition: 'all 0.3s ease',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#D4AF37';
                  e.currentTarget.style.color = '#F5F1E8';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#D4AF37';
                  e.currentTarget.style.transform = 'none';
                }}
              >
                <LinkedinIcon size={18} />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'transparent',
                  border: '1.5px solid #D4AF37',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#D4AF37',
                  transition: 'all 0.3s ease',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#D4AF37';
                  e.currentTarget.style.color = '#F5F1E8';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#D4AF37';
                  e.currentTarget.style.transform = 'none';
                }}
              >
                <XIcon size={16} color="currentColor" />
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'transparent',
                  border: '1.5px solid #D4AF37',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#D4AF37',
                  transition: 'all 0.3s ease',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#D4AF37';
                  e.currentTarget.style.color = '#F5F1E8';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#D4AF37';
                  e.currentTarget.style.transform = 'none';
                }}
              >
                <GithubIcon size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: NAVIGATION */}
          <div>
            <h3
              style={{
                color: '#D4AF37',
                fontSize: '0.88rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '1.35rem',
                fontFamily: 'var(--font-serif)'
              }}
            >
              NAVIGATION
            </h3>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                fontSize: '0.92rem'
              }}
            >
              {[
                { label: 'Home', view: 'home' },
                { label: 'Services', view: 'catalog' },
                { label: 'Portfolio', view: 'catalog' },
                { label: 'About Us', view: 'about' },
                { label: 'Blog', view: 'blog' },
                { label: 'Contact', view: 'contact' }
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => handleNavClick(item.view)}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      color: '#2C2420',
                      cursor: 'pointer',
                      fontSize: '0.92rem',
                      fontFamily: 'inherit',
                      transition: 'all 0.25s ease',
                      textAlign: 'left',
                      position: 'relative'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#D4AF37';
                      e.currentTarget.style.textDecoration = 'underline';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#2C2420';
                      e.currentTarget.style.textDecoration = 'none';
                    }}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: SERVICES */}
          <div>
            <h3
              style={{
                color: '#D4AF37',
                fontSize: '0.88rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '1.35rem',
                fontFamily: 'var(--font-serif)'
              }}
            >
              SERVICES
            </h3>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                fontSize: '0.92rem'
              }}
            >
              {[
                'AI Automation',
                'Web Design & Development',
                'Agentic AI Systems',
                'AI Strategy & Consulting',
                'Maintenance & Support'
              ].map((service) => (
                <li key={service}>
                  <button
                    onClick={() => handleNavClick('catalog')}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      color: '#2C2420',
                      cursor: 'pointer',
                      fontSize: '0.92rem',
                      fontFamily: 'inherit',
                      transition: 'all 0.25s ease',
                      textAlign: 'left'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#D4AF37';
                      e.currentTarget.style.textDecoration = 'underline';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#2C2420';
                      e.currentTarget.style.textDecoration = 'none';
                    }}
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider Line & Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid rgba(212, 175, 55, 0.25)',
            paddingTop: '1.75rem',
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.35rem',
            fontSize: '0.9rem',
            color: '#2C2420'
          }}
        >
          <span>© 2026</span>
          <strong style={{ color: '#2C2420', fontWeight: 700, marginLeft: '0.25rem', fontFamily: 'var(--font-serif)' }}>UpscaleTechSolutions</strong>
          <span>. All rights reserved.</span>
          <span style={{ margin: '0 0.35rem', color: '#D4AF37' }}>•</span>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <Mail size={16} style={{ color: '#D4AF37' }} />
            <a
              href="mailto:upscaletechsolution@gmail.com"
              style={{
                color: '#D4AF37',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'color 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#2C2420';
                e.currentTarget.style.textDecoration = 'underline';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#D4AF37';
                e.currentTarget.style.textDecoration = 'none';
              }}
            >
              upscaletechsolution@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

