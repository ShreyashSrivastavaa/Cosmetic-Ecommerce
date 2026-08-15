import React, { useState } from 'react';
import { User, Package, MapPin, Heart, LogOut, Edit3, Plus, Trash2, Check, Sparkles, Clock, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../data/products';

interface AccountViewProps {
  initialTab?: string;
  onNavigate: (view: string, param?: string) => void;
  onQuickView: (product: Product) => void;
  onSelectProduct: (productId: string) => void;
}

export const AccountView: React.FC<AccountViewProps> = ({ initialTab = 'profile', onNavigate, onQuickView, onSelectProduct }) => {
  const { user, logout, updateProfile, deleteAddress, addAddress } = useAuth();
  const { wishlist } = useWishlist();
  const { addToCart } = useCart();

  const [activeTab, setActiveTab] = useState<string>(initialTab);

  // Edit profile state
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [skinType, setSkinType] = useState(user?.skinType || 'Combination');
  const [primaryConcern, setPrimaryConcern] = useState(user?.primaryConcern || 'Hydration');

  // New Address modal state
  const [showAddAddr, setShowAddAddr] = useState(false);
  const [addrStreet, setAddrStreet] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrState, setAddrState] = useState('');
  const [addrZip, setAddrZip] = useState('');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ firstName, lastName, phone, skinType, primaryConcern });
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (addrStreet && addrCity && addrZip) {
      addAddress({
        firstName: user?.firstName || 'Valued',
        lastName: user?.lastName || 'Customer',
        street: addrStreet,
        city: addrCity,
        state: addrState || 'NY',
        zip: addrZip,
        country: 'United States',
        isDefault: false
      });
      setShowAddAddr(false);
      setAddrStreet('');
      setAddrCity('');
      setAddrZip('');
    }
  };

  if (!user) {
    return (
      <div className="section-padding" style={{ textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>Please log in to view your account</h2>
        <button onClick={() => onNavigate('login')} className="btn btn-primary">Sign In / Register</button>
      </div>
    );
  }

  return (
    <div className="section-padding">
      <div className="container">
        
        {/* Account Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="sub-title">WELCOME BACK</span>
            <h1 className="title-md" style={{ fontFamily: 'var(--font-serif)' }}>
              {user.firstName} {user.lastName}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {user.email} • Member since August 2026
            </p>
          </div>
          <button onClick={logout} className="btn btn-secondary btn-sm">
            <LogOut size={16} /> Sign Out
          </button>
        </div>

        {/* Layout Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '2.5rem' }} className="account-grid-layout">
          
          {/* Navigation Sidebar */}
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '1rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', height: 'fit-content' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <button
                onClick={() => setActiveTab('profile')}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  textAlign: 'left',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  backgroundColor: activeTab === 'profile' ? 'var(--gold-gradient)' : 'transparent',
                  color: activeTab === 'profile' ? '#121113' : 'var(--text-primary)'
                }}
              >
                <User size={18} /> My Profile
              </button>

              <button
                onClick={() => setActiveTab('orders')}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  textAlign: 'left',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  backgroundColor: activeTab === 'orders' ? 'var(--gold-gradient)' : 'transparent',
                  color: activeTab === 'orders' ? '#121113' : 'var(--text-primary)'
                }}
              >
                <Package size={18} /> Order History ({user.orders.length})
              </button>

              <button
                onClick={() => setActiveTab('addresses')}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  textAlign: 'left',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  backgroundColor: activeTab === 'addresses' ? 'var(--gold-gradient)' : 'transparent',
                  color: activeTab === 'addresses' ? '#121113' : 'var(--text-primary)'
                }}
              >
                <MapPin size={18} /> Address Book ({user.addresses.length})
              </button>

              <button
                onClick={() => setActiveTab('wishlist')}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  textAlign: 'left',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  backgroundColor: activeTab === 'wishlist' ? 'var(--gold-gradient)' : 'transparent',
                  color: activeTab === 'wishlist' ? '#121113' : 'var(--text-primary)'
                }}
              >
                <Heart size={18} /> Saved Wishlist ({wishlist.length})
              </button>
            </div>
          </div>

          {/* Main Account Tab Content */}
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
            
            {/* Tab 1: Profile Settings */}
            {activeTab === 'profile' && (
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', marginBottom: '1.5rem' }}>Personal Profile & Beauty Preferences</h3>
                <form onSubmit={handleSaveProfile}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label">First Name</label>
                      <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="input-field" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Last Name</label>
                      <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className="input-field" />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label">Phone Number</label>
                      <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="input-field" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email Address (Read-only)</label>
                      <input type="text" value={user.email} disabled className="input-field" style={{ opacity: 0.6 }} />
                    </div>
                  </div>

                  <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-light)' }}>
                    <h4 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-serif)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Sparkles size={16} style={{ color: 'var(--accent-gold)' }} /> Skin Profile Settings
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label">Primary Skin Type</label>
                        <select value={skinType} onChange={(e) => setSkinType(e.target.value)} className="input-field">
                          <option value="Oily">Oily Skin</option>
                          <option value="Dry">Dry Skin</option>
                          <option value="Combination">Combination Skin</option>
                          <option value="Sensitive">Sensitive Skin</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Primary Target Concern</label>
                        <input type="text" value={primaryConcern} onChange={(e) => setPrimaryConcern(e.target.value)} className="input-field" />
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
                    Save Profile Changes
                  </button>
                </form>
              </div>
            )}

            {/* Tab 2: Orders */}
            {activeTab === 'orders' && (
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', marginBottom: '1.5rem' }}>My Orders & Delivery Tracking</h3>
                {user.orders.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)' }}>You have no past orders yet.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {user.orders.map((ord) => (
                      <div key={ord.id} style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-light)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                          <div>
                            <span style={{ fontWeight: 700, fontSize: '1rem' }}>{ord.orderNumber}</span>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: '0.75rem' }}>Ordered on {ord.date}</span>
                          </div>
                          <span className="badge badge-gold" style={{ fontSize: '0.8rem' }}>{ord.status}</span>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                          Items: <strong>{ord.itemsSummary}</strong>
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '0.75rem' }}>
                          <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>Total: ${ord.total.toFixed(2)}</span>
                          <button onClick={() => onNavigate('catalog')} className="btn btn-secondary btn-sm">
                            <RefreshCw size={14} /> Buy Again
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: Address Book */}
            {activeTab === 'addresses' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem' }}>Saved Shipping Addresses</h3>
                  <button onClick={() => setShowAddAddr(!showAddAddr)} className="btn btn-secondary btn-sm">
                    <Plus size={16} /> Add New Address
                  </button>
                </div>

                {showAddAddr && (
                  <form onSubmit={handleSaveAddress} style={{ padding: '1.25rem', backgroundColor: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
                    <div className="form-group">
                      <label className="form-label">Street Address</label>
                      <input type="text" value={addrStreet} onChange={(e) => setAddrStreet(e.target.value)} required className="input-field" />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label">City</label>
                        <input type="text" value={addrCity} onChange={(e) => setAddrCity(e.target.value)} required className="input-field" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">State</label>
                        <input type="text" value={addrState} onChange={(e) => setAddrState(e.target.value)} required className="input-field" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">ZIP Code</label>
                        <input type="text" value={addrZip} onChange={(e) => setAddrZip(e.target.value)} required className="input-field" />
                      </div>
                    </div>
                    <button type="submit" className="btn btn-primary btn-sm">Save Address</button>
                  </form>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                  {user.addresses.map((a) => (
                    <div key={a.id} style={{ padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-primary)' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.3rem' }}>{a.firstName} {a.lastName}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                        {a.street}<br />
                        {a.city}, {a.state} {a.zip}<br />
                        {a.country}
                      </div>
                      <button onClick={() => deleteAddress(a.id)} style={{ color: 'var(--rose-accent)', fontSize: '0.8rem', marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 4: Wishlist Grid */}
            {activeTab === 'wishlist' && (
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', marginBottom: '1.5rem' }}>Your Saved Beauty Wishlist</h3>
                {wishlist.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)' }}>Your wishlist is currently empty. Click the heart icon on any product to save it!</p>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '1.5rem' }}>
                    {wishlist.map((p) => (
                      <ProductCard
                        key={p.id}
                        product={p}
                        onQuickView={onQuickView}
                        onSelectProduct={onSelectProduct}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 899px) {
          .account-grid-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
