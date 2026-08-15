import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export const ContactView: React.FC = () => {
  const { showToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Order Question');
  const [message, setMessage] = useState('');
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'Hello! I am Aura, your virtual beauty assistant. How can I help you today?' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Your message has been sent to our customer care team!', 'success');
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    setChatMessages((prev) => [
      ...prev,
      { sender: 'user', text: chatInput },
      { sender: 'bot', text: 'Thank you for reaching out! A beauty specialist will respond within 2 minutes.' }
    ]);
    setChatInput('');
  };

  return (
    <div className="section-padding">
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3.5rem auto' }}>
          <span className="sub-title">WE ARE HERE FOR YOU</span>
          <h1 className="title-md" style={{ fontFamily: 'var(--font-serif)' }}>Contact Customer Support</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Have a question about shade matching, order tracking, or return policies? Reach out anytime.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }} className="contact-grid-layout">
          
          {/* Left Form */}
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', marginBottom: '1.5rem' }}>Send Us a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="input-field" />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="input-field" />
              </div>

              <div className="form-group">
                <label className="form-label">Subject</label>
                <select value={subject} onChange={(e) => setSubject(e.target.value)} className="input-field">
                  <option value="Order Question">Order Inquiry & Tracking</option>
                  <option value="Shade Match">Shade Match & Recommendation</option>
                  <option value="Return">Return / Exchange Request</option>
                  <option value="Press">Press & Wholesale</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} required className="input-field" />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                <Send size={16} /> Send Message
              </button>
            </form>
          </div>

          {/* Right Info & Live Chat Widget Teaser */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', marginBottom: '1.5rem' }}>Boutique Information</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <MapPin size={20} style={{ color: 'var(--accent-gold)' }} />
                  <div>
                    <strong>Aura Flagship Boutique:</strong><br />
                    742 Fifth Avenue, New York, NY 10019
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <Phone size={20} style={{ color: 'var(--accent-gold)' }} />
                  <div>
                    <strong>Customer Care Line:</strong><br />
                    +1 (800) 555-AURA (Mon-Fri 9am - 8pm EST)
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <Mail size={20} style={{ color: 'var(--accent-gold)' }} />
                  <div>
                    <strong>Support Email:</strong><br />
                    concierge@auraluxecosmetics.com
                  </div>
                </div>
              </div>
            </div>

            {/* Live Chat Widget Box */}
            <div style={{ backgroundColor: 'var(--plum-dark)', color: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <MessageSquare size={24} style={{ color: 'var(--accent-gold)' }} />
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: '#FAF7F2' }}>Instant Live Chat</h3>
              </div>
              <p style={{ fontSize: '0.85rem', opacity: 0.85, marginBottom: '1.25rem' }}>
                Chat live with our licensed aesthetician for instant shade matching recommendations.
              </p>
              <button onClick={() => setChatOpen(!chatOpen)} className="btn btn-primary btn-sm">
                {chatOpen ? 'Close Chat Widget' : 'Open Live Chat Window'}
              </button>

              {chatOpen && (
                <div style={{ marginTop: '1.5rem', backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', borderRadius: 'var(--radius-md)', padding: '1rem' }}>
                  <div style={{ height: '160px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.85rem' }}>
                    {chatMessages.map((m, idx) => (
                      <div key={idx} style={{ alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start', background: m.sender === 'user' ? 'var(--gold-gradient)' : 'var(--bg-tertiary)', color: m.sender === 'user' ? '#121113' : 'var(--text-primary)', padding: '0.5rem 0.8rem', borderRadius: 'var(--radius-md)', maxWidth: '80%' }}>
                        {m.text}
                      </div>
                    ))}
                  </div>

                  <form onSubmit={handleSendChatMessage} style={{ display: 'flex', gap: '0.4rem' }}>
                    <input type="text" placeholder="Type a message..." value={chatInput} onChange={(e) => setChatInput(e.target.value)} className="input-field" style={{ fontSize: '0.8rem', padding: '0.4rem 0.6rem' }} />
                    <button type="submit" className="btn btn-primary btn-sm" style={{ padding: '0.4rem 0.8rem' }}>Send</button>
                  </form>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 899px) {
          .contact-grid-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};
