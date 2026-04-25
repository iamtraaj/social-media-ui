import React, { useState } from 'react';

const icons = {
  home: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  compass: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
    </svg>
  ),
  message: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  ),
  bookmark: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
    </svg>
  ),
  user: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  ),
};

export default function Sidebar({ navItems, user, onNavChange }) {
  const [active, setActive] = useState('home');

  const handleClick = (id) => {
    setActive(id);
    onNavChange?.(id);
  };

  return (
    <aside className="sidebar sticky-column feed-layout__sidebar">
      <nav className="sidebar__nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`sidebar__item${active === item.id ? ' sidebar__item--active' : ''}`}
            onClick={() => handleClick(item.id)}
          >
            <span className="sidebar__item-icon">{icons[item.icon]}</span>
            <span className="sidebar__item-label">{item.label}</span>
            {item.badge && (
              <span className="sidebar__item-badge">{item.badge}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="sidebar__divider" />

      {/* Profile card */}
      <div className="sidebar__profile">
        <div className="sidebar__profile-avatar">
          <img src={user.avatar} alt={user.name} />
        </div>
        <div className="sidebar__profile-info">
          <div className="sidebar__profile-name">{user.name}</div>
          <div className="sidebar__profile-handle">{user.handle}</div>
        </div>
        <svg className="sidebar__profile-menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>
        </svg>
      </div>
    </aside>
  );
}
