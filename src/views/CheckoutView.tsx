import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck, CreditCard, Truck, Lock, ArrowRight, Printer, Download, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

interface CheckoutViewProps {
  onNavigate: (view: string, param?: string) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({ onNavigate }) => {
  const { cart, subtotal, discountAmount, total, clearCart, promoCode } = useCart();
  const { user, placeOrder } = useAuth();
  const { showToast } = useToast();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Form State
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [street, setStreet] = useState(user?.addresses[0]?.street || '');
  const [city, setCity] = useState(user?.addresses[0]?.city || '');
  const [state, setState] = useState(user?.addresses[0]?.state || 'NY');
  const [zip, setZip] = useState(user?.addresses[0]?.zip || '');
  const [country, setCountry] = useState('United States');

  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express' | 'overnight'>('standard');
  const shippingCosts = { standard: 0, express: 9.99, overnight: 19.99 };

  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'apple' | 'klarna'>('card');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvv, setCardCvv] = useState('420');

  // Confirmation state
  const [completedOrderNumber, setCompletedOrderNumber] = useState<string | null>(null);

  const finalShippingFee = shippingCosts[shippingMethod];
  const grandTotal = Math.max(0, subtotal - discountAmount + finalShippingFee);

  const handlePlaceOrder = () => {
    if (!firstName || !street || !city || !zip) {
      showToast('Please complete your shipping address.', 'error');
      setStep(1);
      return;
    }

    const orderNum = placeOrder({
      total: grandTotal,
      status: 'Processing',
      itemsCount: cart.reduce((acc, item) => acc + item.quantity, 0),
      itemsSummary: cart.map((i) => i.product.name).join(', ')
    });

    setCompletedOrderNumber(orderNum);
    setStep(5);
    clearCart();
    showToast(`Order ${orderNum} placed successfully!`, 'success');
  };

  const handlePrintInvoice = () => {
    window.print();
  };

  if (step === 5 && completedOrderNumber) {
    return (
      <div className="section-padding">
        <div className="container" style={{ maxWidth: '750px' }}>
          <div
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-lg)',
              padding: '3rem',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-lg)'
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'var(--gold-gradient)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#121113', marginBottom: '1rem' }}>
                <CheckCircle2 size={40} />
              </div>
              <span className="sub-title">THANK YOU FOR YOUR ORDER</span>
              <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.25rem', marginBottom: '0.5rem' }}>
                Order #{completedOrderNumber} Confirmed!
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                We have sent a detailed order receipt and tracking link to <strong>{email}</strong>.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div style={{ backgroundColor: 'var(--bg-primary)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem', marginBottom: '1rem', fontSize: '0.9rem', fontWeight: 600 }}>
                <span>Delivery Address:</span>
                <span>{firstName} {lastName}, {street}, {city}, {state} {zip}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem', marginBottom: '1rem', fontSize: '0.9rem', fontWeight: 600 }}>
                <span>Shipping Speed:</span>
                <span style={{ textTransform: 'capitalize' }}>{shippingMethod} Delivery</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 700 }}>
                <span>Total Amount Paid:</span>
                <span style={{ color: 'var(--accent-gold)' }}>${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button onClick={handlePrintInvoice} className="btn btn-secondary" style={{ flex: 1 }}>
                <Printer size={16} /> Print / Save Invoice PDF
              </button>
              <button onClick={() => onNavigate('home')} className="btn btn-primary" style={{ flex: 1 }}>
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section-padding">
      <div className="container">
        
        <div style={{ marginBottom: '2rem' }}>
          <h1 className="title-md" style={{ fontFamily: 'var(--font-serif)' }}>
            Express Checkout
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Fast, 256-Bit SSL encrypted secure payment process.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2.5rem' }} className="checkout-grid-layout">
          
          {/* Multi-step Forms Accordion */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* Step 1: Shipping Address */}
            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: step === 1 ? '2px solid var(--accent-gold)' : '1px solid var(--border-light)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--plum-dark)', color: 'white', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem' }}>1</span>
                  Shipping Address
                </h3>
                {step > 1 && (
                  <button onClick={() => setStep(1)} style={{ color: 'var(--accent-gold)', fontSize: '0.85rem', fontWeight: 600 }}>
                    Edit
                  </button>
                )}
              </div>

              {step === 1 && (
                <div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label">First Name *</label>
                      <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="input-field" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Last Name *</label>
                      <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className="input-field" required />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label">Email Address *</label>
                      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Phone Number</label>
                      <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="input-field" />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Street Address *</label>
                    <input type="text" value={street} onChange={(e) => setStreet(e.target.value)} placeholder="House/Apt Number and Street Name" className="input-field" required />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label">City *</label>
                      <input type="text" value={city} onChange={(e) => setCity(e.target.value)} className="input-field" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">State *</label>
                      <input type="text" value={state} onChange={(e) => setState(e.target.value)} className="input-field" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">ZIP Code *</label>
                      <input type="text" value={zip} onChange={(e) => setZip(e.target.value)} className="input-field" required />
                    </div>
                  </div>

                  <button onClick={() => setStep(2)} className="btn btn-primary" style={{ marginTop: '1rem' }}>
                    Continue to Shipping Method →
                  </button>
                </div>
              )}
            </div>

            {/* Step 2: Shipping Method */}
            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: step === 2 ? '2px solid var(--accent-gold)' : '1px solid var(--border-light)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--plum-dark)', color: 'white', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem' }}>2</span>
                  Shipping Speed
                </h3>
                {step > 2 && (
                  <button onClick={() => setStep(2)} style={{ color: 'var(--accent-gold)', fontSize: '0.85rem', fontWeight: 600 }}>
                    Edit
                  </button>
                )}
              </div>

              {step === 2 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <input type="radio" name="ship" checked={shippingMethod === 'standard'} onChange={() => setShippingMethod('standard')} accentColor="var(--accent-gold)" />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>Standard Ground Shipping</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Delivered in 4-6 business days</div>
                      </div>
                    </div>
                    <span style={{ fontWeight: 700, color: 'var(--emerald-green)' }}>FREE</span>
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)', cursor: 'pointer' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <input type="radio" name="ship" checked={shippingMethod === 'express'} onChange={() => setShippingMethod('express')} accentColor="var(--accent-gold)" />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>Express Priority Courier</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Delivered in 2-3 business days</div>
                      </div>
                    </div>
                    <span style={{ fontWeight: 700 }}>$9.99</span>
                  </label>

                  <button onClick={() => setStep(4)} className="btn btn-primary" style={{ marginTop: '1rem', width: 'fit-content' }}>
                    Continue to Payment →
                  </button>
                </div>
              )}
            </div>

            {/* Step 4: Payment Method */}
            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: step === 4 ? '2px solid var(--accent-gold)' : '1px solid var(--border-light)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--plum-dark)', color: 'white', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem' }}>3</span>
                  Payment Method
                </h3>
              </div>

              {step === 4 && (
                <div>
                  <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                    <button onClick={() => setPaymentMethod('card')} className={`btn ${paymentMethod === 'card' ? 'btn-primary' : 'btn-secondary'} btn-sm`}>Credit Card</button>
                    <button onClick={() => setPaymentMethod('paypal')} className={`btn ${paymentMethod === 'paypal' ? 'btn-primary' : 'btn-secondary'} btn-sm`}>PayPal</button>
                    <button onClick={() => setPaymentMethod('apple')} className={`btn ${paymentMethod === 'apple' ? 'btn-primary' : 'btn-secondary'} btn-sm`}>Apple Pay</button>
                    <button onClick={() => setPaymentMethod('klarna')} className={`btn ${paymentMethod === 'klarna' ? 'btn-primary' : 'btn-secondary'} btn-sm`}>Klarna (4x Pay)</button>
                  </div>

                  {paymentMethod === 'card' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label">Card Number</label>
                        <input type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} className="input-field" />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                          <label className="form-label">Expiry (MM/YY)</label>
                          <input type="text" value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} className="input-field" />
                        </div>
                        <div className="form-group">
                          <label className="form-label">CVV Code</label>
                          <input type="text" value={cardCvv} onChange={(e) => setCardCvv(e.target.value)} className="input-field" />
                        </div>
                      </div>
                    </div>
                  )}

                  <button onClick={handlePlaceOrder} className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '1.5rem' }}>
                    <Lock size={18} /> Place Order & Pay (${grandTotal.toFixed(2)})
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Right Column Order Summary Sticky Box */}
          <div>
            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', position: 'sticky', top: '100px' }}>
              <h3 style={{ fontSize: '1.15rem', fontFamily: 'var(--font-serif)', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
                Order Summary ({cart.reduce((a, c) => a + c.quantity, 0)} items)
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '280px', overflowY: 'auto', marginBottom: '1.25rem' }}>
                {cart.map((item) => (
                  <div key={item.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <img src={item.product.images[0]} alt={item.product.name} style={{ width: '52px', height: '52px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                    <div style={{ flex: 1, fontSize: '0.85rem' }}>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.product.name}</div>
                      <div style={{ color: 'var(--text-muted)' }}>Qty: {item.quantity}</div>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                      ${(item.unitPrice * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent-gold)' }}>
                    <span>Promo Code ({promoCode})</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Shipping ({shippingMethod})</span>
                  <span>{finalShippingFee === 0 ? <strong style={{ color: 'var(--emerald-green)' }}>FREE</strong> : `$${finalShippingFee.toFixed(2)}`}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
                  <span>Total Amount</span>
                  <span style={{ color: 'var(--accent-gold)' }}>${grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 899px) {
          .checkout-grid-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
