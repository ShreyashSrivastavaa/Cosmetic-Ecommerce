import React, { useState } from 'react';
import { BLOG_POSTS, BlogPost } from '../data/blogs';
import { Clock, User, ArrowLeft, Share2 } from 'lucide-react';

interface BlogViewProps {
  initialSlug?: string;
  onNavigate: (view: string, param?: string) => void;
}

export const BlogView: React.FC<BlogViewProps> = ({ initialSlug, onNavigate }) => {
  const selectedArticle = BLOG_POSTS.find((b) => b.slug === initialSlug);

  if (selectedArticle) {
    return (
      <div className="section-padding">
        <div className="container" style={{ maxWidth: '800px' }}>
          <button
            onClick={() => onNavigate('blog')}
            className="btn btn-secondary btn-sm"
            style={{ marginBottom: '2rem' }}
          >
            <ArrowLeft size={16} /> Back to Beauty Journal
          </button>

          <span className="sub-title">{selectedArticle.category}</span>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            {selectedArticle.title}
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
            <span>By {selectedArticle.author}</span>
            <span>•</span>
            <span>{selectedArticle.date}</span>
            <span>•</span>
            <span>{selectedArticle.readTime}</span>
          </div>

          <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', height: '420px', marginBottom: '2.5rem' }}>
            <img src={selectedArticle.image} alt={selectedArticle.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>

          <div
            style={{ fontSize: '1.05rem', lineHeight: 1.8, color: 'var(--text-primary)' }}
            dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="section-padding">
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3.5rem auto' }}>
          <span className="sub-title">AURA BEAUTY JOURNAL</span>
          <h1 className="title-md" style={{ fontFamily: 'var(--font-serif)' }}>Dermatological Science & Rituals</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Expert guides on botanical ingredients, skincare routines, and makeup techniques.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {BLOG_POSTS.map((post) => (
            <div
              key={post.id}
              onClick={() => onNavigate('blog', post.slug)}
              style={{
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--border-light)',
                cursor: 'pointer',
                transition: 'transform 0.3s'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-4px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <img src={post.image} alt={post.title} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem' }}>
                <span className="badge badge-gold" style={{ marginBottom: '0.75rem' }}>{post.category}</span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                  {post.title}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                  {post.excerpt}
                </p>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
                  <span>{post.author}</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
