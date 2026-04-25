import React, { useState } from 'react';
import StorySection from '../components/StorySection/StorySection';
import PostCard from '../components/PostCard/PostCard';

const TABS = [
  { id: 'foryou',   label: 'For You' },
  { id: 'following',label: 'Following' },
  { id: 'trending', label: 'Trending' },
];

export default function FeedPage({ stories, posts, user }) {
  const [activeTab, setActiveTab] = useState('foryou');

  return (
    <main className="feed-page feed-layout__feed">

      {/* Stories */}
      <StorySection stories={stories} />

      {/* Compose */}
      <div className="feed-page__compose">
        <img className="feed-page__compose-avatar" src={user.avatar} alt={user.name} />
        <input
          className="feed-page__compose-input"
          type="text"
          placeholder="What's on your mind?"
          readOnly
        />
        <div className="feed-page__compose-actions">
          {/* Photo */}
          <button className="feed-page__compose-action" aria-label="Add photo">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
          </button>
          {/* GIF */}
          <button className="feed-page__compose-action" aria-label="Add GIF">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="2.18"/><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="feed-page__tabs" role="tablist">
        {TABS.map(tab => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`feed-page__tab${activeTab === tab.id ? ' feed-page__tab--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div className="feed-page__posts">
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </main>
  );
}
