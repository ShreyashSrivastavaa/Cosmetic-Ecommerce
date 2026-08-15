import React, { useState } from 'react';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
  category: string;
}

const FAQS: FaqItem[] = [
  {
    category: 'Shipping & Delivery',
    q: 'What are your standard shipping times and fees?',
    a: 'We offer FREE Express Shipping on all orders over $75. Standard shipping takes 3-5 business days ($9.99 for orders under $75). Overnight express delivery is available at checkout for $19.99.'
  },
  {
    category: 'Shipping & Delivery',
    q: 'Do you ship internationally?',
    a: 'Yes! We ship to over 60 countries including Canada, UK, Australia, EU, and Asia Pacific via DHL Express.'
  },
  {
    category: 'Returns & Refunds',
    q: 'What is your return policy?',
    a: 'We offer a 30-Day Happiness Guarantee! If a product or shade does not suit your skin, return it within 30 days for a full refund or exchange.'
  },
  {
    category: 'Formulations & Ingredients',
    q: 'Are all Aura Luxe products cruelty-free and vegan?',
    a: 'Yes, 100%. We are Leaping Bunny certified cruelty-free. None of our ingredients or finished formulas are ever tested on animals.'
  },
  {
    category: 'Formulations & Ingredients',
    q: 'Are your products safe for acne-prone or sensitive skin?',
    a: 'All products undergo rigorous non-comedogenic and hypoallergenic testing to ensure they do not clog pores or irritate sensitive skin barriers.'
  }
];

export const FaqView: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [query, setQuery] = useState('');

  const filtered = FAQS.filter(
    (f) => f.q.toLowerCase().includes(query.toLowerCase()) || f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="section-padding">
      <div className="container" style={{ maxWidth: '800px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="sub-title">HELP CENTER</span>
          <h1 className="title-md" style={{ fontFamily: 'var(--font-serif)' }}>Frequently Asked Questions</h1>
        </div>

        <div style={{ marginBottom: '2rem', position: 'relative' }}>
          <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Search FAQ keywords (e.g. returns, shipping, cruelty-free)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input-field"
            style={{ paddingLeft: '2.75rem' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filtered.map((item, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-light)',
                overflow: 'hidden'
              }}
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                style={{
                  width: '100%',
                  padding: '1.25rem 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  textAlign: 'left',
                  fontWeight: 600,
                  fontSize: '1rem',
                  color: 'var(--text-primary)'
                }}
              >
                <span>{item.q}</span>
                <ChevronDown size={18} style={{ transform: openIdx === idx ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s', color: 'var(--accent-gold)' }} />
              </button>

              {openIdx === idx && (
                <div style={{ padding: '0 1.5rem 1.25rem 1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
