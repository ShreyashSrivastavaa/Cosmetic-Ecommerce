import React, { useState } from 'react';
import { Sparkles, X, Gift } from 'lucide-react';

export const AnnouncementBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div
      style={{
        background: 'var(--gold-gradient)',
        color: '#121113',
        fontSize: '0.85rem',
        fontWeight: 600,
        padding: '0.5rem 1rem',
        textAlign: 'center',
        position: 'relative',
        letterSpacing: '0.03em'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
        <Gift size={16} />
        <span>COMPLIMENTARY LUXURY ESSENCE SAMPLE ON ALL ORDERS OVER $50 • USE CODE <strong>GLOW20</strong> FOR 20% OFF</span>
        <Sparkles size={16} />
      </div>
      <button
        onClick={() => setIsVisible(false)}
        style={{
          position: 'absolute',
          right: '1rem',
          top: '50%',
          transform: 'translateY(-50%)',
          color: '#121113',
          opacity: 0.8,
          cursor: 'pointer'
        }}
        aria-label="Close Announcement"
      >
        <X size={16} />
      </button>
    </div>
  );
};
