import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../mock/blogs';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];

  return (
    <div className="section-padding">
      <div className="container" style={{ maxWidth: '800px' }}>
        <Link to="/blog" className="btn-outline" style={{ marginBottom: '32px', display: 'inline-flex' }}>
          <ArrowLeft size={16} /> Back to All Articles
        </Link>

        <span className="badge-tag" style={{ marginBottom: '16px' }}>{post.category}</span>
        
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#1C2677', marginBottom: '16px', lineHeight: 1.2 }}>
          {post.title}
        </h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px', fontSize: '0.9rem', color: '#64748B' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <img src={post.author.avatar} alt={post.author.name} style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }} />
            <div>
              <strong style={{ color: '#1B2236', display: 'block' }}>{post.author.name}</strong>
              <span>{post.author.role}</span>
            </div>
          </div>
          <span>•</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Calendar size={16} /> {post.publishedAt}
          </div>
          <span>•</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={16} /> {post.readTime}
          </div>
        </div>

        <img src={post.image} alt={post.title} style={{ width: '100%', height: '380px', objectFit: 'cover', borderRadius: '24px', marginBottom: '40px' }} />

        <div style={{ fontSize: '1.05rem', color: '#334155', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
          {post.content}
        </div>

        <div style={{ marginTop: '40px', paddingTop: '24px', borderTop: '1px solid #E2E8F0', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {post.tags.map((t, idx) => (
            <span key={idx} style={{ background: '#F1F5F9', color: '#475569', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600 }}>
              #{t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
