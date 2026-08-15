import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, RotateCcw, ShoppingBag, Droplets, Hourglass, Sun, Layers, ShieldAlert, Target, Feather, Smile } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { PRODUCTS, Product } from '../data/products';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

interface BeautyQuizViewProps {
  onNavigate: (view: string, param?: string) => void;
}

export const BeautyQuizView: React.FC<BeautyQuizViewProps> = ({ onNavigate }) => {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelectOption = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentStep(0);
    setIsCompleted(false);
  };

  // Recommended Products calculation based on quiz answers
  const recommendedBundle: Product[] = PRODUCTS.slice(0, 3);

  const bundleSubtotal = recommendedBundle.reduce((acc, p) => acc + p.price, 0);
  const bundleDiscountPrice = bundleSubtotal * 0.8; // 20% bundle discount

  const handleAddBundleToCart = () => {
    recommendedBundle.forEach((p) => {
      addToCart(p, 1);
    });
    showToast('Complete Personalized Skincare Regimen added to your bag with 20% Bundle Discount!', 'success');
  };

  const currentQ = QUIZ_QUESTIONS[currentStep];

  return (
    <div className="section-padding">
      <div className="container" style={{ maxWidth: '800px' }}>
        
        {!isCompleted ? (
          <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', padding: '3rem', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-md)' }}>
            
            {/* Header Progress Bar */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
              <span className="sub-title" style={{ marginBottom: 0 }}>
                <Sparkles size={14} style={{ display: 'inline', marginRight: '0.4rem' }} />
                AURA BEAUTY CONSULTANT
              </span>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-gold)' }}>
                Step {currentStep + 1} of {QUIZ_QUESTIONS.length}
              </span>
            </div>

            <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--border-light)', borderRadius: 'var(--radius-full)', marginBottom: '2.5rem', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${((currentStep + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                  height: '100%',
                  background: 'var(--gold-gradient)',
                  transition: 'width 0.4s ease'
                }}
              />
            </div>

            {/* Question Title */}
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', marginBottom: '0.5rem', textAlign: 'center' }}>
              {currentQ.title}
            </h2>
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', fontSize: '0.95rem', marginBottom: '2.5rem' }}>
              {currentQ.subtitle}
            </p>

            {/* Options Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
              {currentQ.options.map((opt) => (
                <div
                  key={opt.value}
                  onClick={() => handleSelectOption(currentQ.id, opt.value)}
                  style={{
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-md)',
                    border: answers[currentQ.id] === opt.value ? '2px solid var(--accent-gold)' : '1px solid var(--border-light)',
                    backgroundColor: answers[currentQ.id] === opt.value ? 'rgba(197, 155, 39, 0.08)' : 'var(--bg-primary)',
                    cursor: 'pointer',
                    transition: 'all 0.25s'
                  }}
                  className="quiz-option-card"
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--accent-gold)')}
                  onMouseLeave={(e) => {
                    if (answers[currentQ.id] !== opt.value) {
                      e.currentTarget.style.borderColor = 'var(--border-light)';
                    }
                  }}
                >
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.3rem' }}>
                    {opt.label}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    {opt.description}
                  </p>
                </div>
              ))}
            </div>

            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}
              >
                ← Back to previous question
              </button>
            )}
          </div>
        ) : (
          /* Quiz Results View */
          <div style={{ backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', padding: '3rem', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--gold-gradient)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#121113', marginBottom: '1rem' }}>
                <CheckCircle2 size={32} />
              </div>
              <span className="sub-title">DIAGNOSIS COMPLETE</span>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '0.5rem' }}>
                Your Personalized Botanical Skin Regimen
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Based on your skin profile ({answers.skinType} skin targeting {answers.concern}), our dermatological algorithm formulated this tailored 3-step ritual.
              </p>
            </div>

            {/* Bundle Items Breakdown */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
              {recommendedBundle.map((product, i) => (
                <div key={product.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-light)' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--plum-dark)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem' }}>
                    {i + 1}
                  </div>
                  <img src={product.images[0]} alt={product.name} style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', fontWeight: 600, textTransform: 'uppercase' }}>{product.brand}</div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>{product.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Target: {product.concerns[0] || 'Skin Radiance'}</div>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
                    ${product.price.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            {/* Bundle Discount Banner */}
            <div style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', background: 'rgba(197, 155, 39, 0.12)', border: '1px dashed var(--accent-gold)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--accent-gold)' }}>
                  Exclusive 20% Bundle Discount Applied!
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Regular Price: <span style={{ textDecoration: 'line-through' }}>${bundleSubtotal.toFixed(2)}</span>
                </div>
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                ${bundleDiscountPrice.toFixed(2)}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button onClick={handleAddBundleToCart} className="btn btn-primary btn-lg" style={{ flex: 1 }}>
                <ShoppingBag size={20} /> Add Full Regimen Bundle To Bag
              </button>
              <button onClick={handleRestart} className="btn btn-secondary">
                <RotateCcw size={16} /> Retake Quiz
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
