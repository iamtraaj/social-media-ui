import React, { useState } from 'react';

export default function Navbar({ user }) {
  const [query, setQuery] = useState('');

  return (
    <nav className="navbar feed-layout__navbar">
      {/* Logo */}
      <a href="#" className="navbar__logo">
        <div className="navbar__logo-mark">F</div>
        <span className="navbar__logo-name">
          Feed<span>Lyx</span>
        </span>
      </a>

      {/* Search */}
      <div className="navbar__search">
        <span className="navbar__search-icon">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </span>
        <input
          type="text"
          className="navbar__search-input"
          placeholder="Search people, topics, tags…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      {/* Actions */}
      <div className="navbar__actions">
        {/* Notifications */}
        <button className="navbar__action-btn navbar__action-btn--notify" aria-label="Notifications">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
        </button>

        {/* DMs */}
        <button className="navbar__action-btn" aria-label="Messages">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </button>

        {/* Avatar */}
        <button className="navbar__avatar" aria-label="Profile">
          <img src={user.avatar} alt={user.name} />
        </button>
      </div>
    </nav>
  );
}
