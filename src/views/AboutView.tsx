import React from 'react';
import { Sparkles, Award, ShieldCheck, Heart, Leaf } from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="section-padding">
      <div className="container" style={{ maxWidth: '900px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="sub-title">OUR BOTANICAL PHILOSOPHY</span>
          <h1 className="title-lg" style={{ fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>
            Pure High-Performance Organic Cosmetics
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            Founded in 2024, Aura Luxe was born out of a desire for uncompromising clean beauty: potent plant ingredients backed by dermatological innovation.
          </p>
        </div>

        {/* Story Banner */}
        <div style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', height: '400px', marginBottom: '4rem', boxShadow: 'var(--shadow-md)' }}>
          <img
            src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80"
            alt="About Aura Botanicals"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* 4 Brand Pillars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <Leaf size={32} style={{ color: 'var(--emerald-green)', marginBottom: '1rem' }} />
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>100% Organic Extracts</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Cold-pressed rosehip seed, botanical squalane, and wild damask rose harvested sustainably.
            </p>
          </div>

          <div className="glass-card" style={{ padding: '2rem' }}>
            <Award size={32} style={{ color: 'var(--accent-gold)', marginBottom: '1rem' }} />
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Leaping Bunny Certified</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Zero animal testing across all finished products and raw supplier ingredients.
            </p>
          </div>

          <div className="glass-card" style={{ padding: '2rem' }}>
            <ShieldCheck size={32} style={{ color: 'var(--accent-gold)', marginBottom: '1rem' }} />
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Dermatologist Tested</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Hypoallergenic and non-comedogenic formulations safe for sensitive and acne-prone skin.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
