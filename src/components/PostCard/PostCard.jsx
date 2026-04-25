import React, { useState } from 'react';

function formatCount(n) {
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return String(n);
}

function parseText(text) {
  // Highlight hashtags and mentions
  const parts = text.split(/(#\w+|@\w+)/g);
  return parts.map((part, i) =>
    /^[#@]/.test(part)
      ? <span key={i} className="post-card__tag">{part}</span>
      : part
  );
}

export default function PostCard({ post }) {
  const [liked, setLiked]   = useState(post.liked);
  const [likes, setLikes]   = useState(post.likes);
  const [shared, setShared] = useState(false);

  const handleLike = () => {
    setLiked(prev => {
      const next = !prev;
      setLikes(l => next ? l + 1 : l - 1);
      return next;
    });
  };

  return (
    <article className="post-card">
      {/* Header */}
      <header className="post-card__header">
        <div className="post-card__user">
          <div className={`post-card__avatar-wrap${post.user.hasStory ? ' post-card__avatar-wrap--has-story' : ''}`}>
            <img className="post-card__avatar-img" src={post.user.avatar} alt={post.user.name} />
            {post.user.online && <span className="post-card__status-dot" />}
          </div>
          <div className="post-card__meta">
            <div className="post-card__username">{post.user.name}</div>
            <div className="post-card__handle-row">
              <span className="post-card__handle">{post.user.handle}</span>
              <span className="post-card__dot" />
              <span className="post-card__timestamp">{post.timestamp}</span>
            </div>
          </div>
        </div>

        <button className="post-card__menu-btn" aria-label="Post options">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/>
          </svg>
        </button>
      </header>

      {/* Body text */}
      <div className="post-card__body">
        <p className="post-card__text">{parseText(post.text)}</p>
      </div>

      {/* Image */}
      {post.image && (
        <div className="post-card__image-wrap">
          <img className="post-card__image" src={post.image} alt="Post visual" loading="lazy" />
        </div>
      )}

      {/* Stats */}
      <div className="post-card__stats">
        <span className="post-card__stat">
          <strong>{formatCount(likes)}</strong> likes
        </span>
        <span className="post-card__stat">
          <strong>{formatCount(post.comments)}</strong> comments
        </span>
        <span className="post-card__stat">
          <strong>{formatCount(post.shares)}</strong> shares
        </span>
      </div>

      {/* Actions */}
      <div className="post-card__actions">
        {/* Like */}
        <button
          className={`post-card__action-btn post-card__action-btn--like${liked ? ' post-card__action-btn--active' : ''}`}
          onClick={handleLike}
          aria-label={liked ? 'Unlike' : 'Like'}
        >
          <svg viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <span>{liked ? 'Liked' : 'Like'}</span>
        </button>

        {/* Comment */}
        <button className="post-card__action-btn post-card__action-btn--comment" aria-label="Comment">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          <span>Comment</span>
        </button>

        {/* Share */}
        <button
          className={`post-card__action-btn post-card__action-btn--share${shared ? ' post-card__action-btn--active' : ''}`}
          onClick={() => setShared(s => !s)}
          aria-label="Share"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/>
            <polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>
          </svg>
          <span>Share</span>
        </button>
      </div>
    </article>
  );
}
