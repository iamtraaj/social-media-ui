import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Sidebar from './components/Sidebar/Sidebar';
import FeedPage from './pages/FeedPage';
import AsidePanel from './components/AsidePanel/AsidePanel';
import { currentUser, stories, posts, suggestions, trending, navItems } from './data/mockData';
import '../styles/main.scss';

export default function App() {
  return (
    <div className="app-shell">
      <div className="feed-layout">
        {/* Navbar */}
        <Navbar user={currentUser} />

        {/* Left Sidebar */}
        <Sidebar navItems={navItems} user={currentUser} />

        {/* Center Feed */}
        <FeedPage stories={stories} posts={posts} user={currentUser} />

        {/* Right Aside */}
        <AsidePanel suggestions={suggestions} trending={trending} />
      </div>
    </div>
  );
}
