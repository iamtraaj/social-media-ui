import React, { useState } from 'react';
import Button from '../Button/Button';

export default function AsidePanel({ suggestions, trending }) {
  const [followed, setFollowed] = useState({});

  const toggleFollow = (id) =>
    setFollowed(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <aside className="aside-panel sticky-column feed-layout__aside">

      {/* Who to follow */}
      <div className="aside-panel__section">
        <div className="aside-panel__section-title">Who to follow</div>

        {suggestions.map(user => (
          <div key={user.id} className="aside-panel__suggestion">
            <div className="aside-panel__suggestion-user">
              <img className="aside-panel__suggestion-avatar" src={user.avatar} alt={user.name} />
              <div className="aside-panel__suggestion-info">
                <div className="aside-panel__suggestion-name">{user.name}</div>
                <div className="aside-panel__suggestion-reason">{user.reason}</div>
              </div>
            </div>
            <Button
              variant={followed[user.id] ? 'ghost' : 'outline'}
              size="sm"
              onClick={() => toggleFollow(user.id)}
            >
              {followed[user.id] ? 'Following' : 'Follow'}
            </Button>
          </div>
        ))}
      </div>

      {/* Trending */}
      <div className="aside-panel__section">
        <div className="aside-panel__section-title">Trending</div>

        {trending.map((item, i) => (
          <div key={item.id} className="aside-panel__trend">
            <span className="aside-panel__trend-rank">{i + 1}</span>
            <div className="aside-panel__trend-info">
              <div className="aside-panel__trend-category">{item.category}</div>
              <div className="aside-panel__trend-tag">{item.tag}</div>
              <div className="aside-panel__trend-count">{item.posts}</div>
            </div>
          </div>
        ))}
      </div>

    </aside>
  );
}
