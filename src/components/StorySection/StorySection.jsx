import React from 'react';

export default function StorySection({ stories }) {
  return (
    <section className="stories">
      <div className="stories__header">
        <span className="stories__title">Stories</span>
        <span className="stories__see-all">See all</span>
      </div>

      <div className="stories__track">
        {stories.map(story => (
          <button
            key={story.id}
            className={[
              'stories__item',
              story.isOwn  ? 'stories__item--own'  : '',
              story.seen   ? 'stories__item--seen' : '',
            ].filter(Boolean).join(' ')}
            aria-label={story.isOwn ? 'Add to your story' : `View ${story.name}'s story`}
          >
            <div className={`stories__avatar-wrap${story.isOwn ? ' stories__avatar-wrap--add' : ''}`}>
              <img className="stories__avatar-img" src={story.avatar} alt={story.name} />
              {story.isOwn && <span className="stories__add-icon">+</span>}
            </div>
            <span className="stories__name">{story.isOwn ? 'Your Story' : story.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
