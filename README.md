# VoidFeed — Social Media UI

A responsive social media feed built with **React + SCSS** following strict BEM architecture and a structured SCSS folder system.

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Then open **http://localhost:5173**

---

## 📁 Project Structure

```
social-feed/
├── index.html
├── vite.config.js
├── package.json
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── data/
│   │   └── mockData.js            # All mock posts, stories, users
│   ├── components/
│   │   ├── Navbar/
│   │   │   └── Navbar.jsx
│   │   ├── Sidebar/
│   │   │   └── Sidebar.jsx
│   │   ├── PostCard/
│   │   │   └── PostCard.jsx       ← Most important component
│   │   ├── StorySection/
│   │   │   └── StorySection.jsx
│   │   ├── AsidePanel/
│   │   │   └── AsidePanel.jsx
│   │   └── Button/
│   │       └── Button.jsx
│   └── pages/
│       └── FeedPage.jsx
└── styles/
    ├── main.scss                  # Master import file
    ├── abstracts/
    │   ├── _variables.scss        # Color, typography, spacing tokens
    │   ├── _mixins.scss           # flex(), card(), glass(), BEM helpers
    │   ├── _functions.scss        # sp(), rem(), z(), shade(), fluid-type()
    │   └── _index.scss            # @forward barrel
    ├── base/
    │   ├── _reset.scss            # CSS reset + global keyframes
    │   └── _typography.scss       # Font imports, heading scale, text utils
    ├── layout/
    │   └── _grid.scss             # 3-column grid, feed-layout, sticky columns
    ├── components/
    │   ├── _navbar.scss
    │   ├── _sidebar.scss
    │   ├── _post-card.scss        ← SCSS quality showcase
    │   ├── _button.scss           # Full variant system (5 variants × 3 sizes)
    │   ├── _stories.scss
    │   └── _aside-panel.scss
    └── pages/
        └── _feed.scss             # Compose box, tabs, skeleton loader
```

---

## 🎨 SCSS Features Used

| Feature | Where |
|---|---|
| **Variables** | `abstracts/_variables.scss` — full design token system |
| **Mixins** | `abstracts/_mixins.scss` — `flex()`, `card()`, `glass()`, `icon-btn()`, `truncate()` etc. |
| **Functions** | `abstracts/_functions.scss` — `sp()`, `rem()`, `z()`, `shade()`, `fluid-type()` |
| **BEM Naming** | All components: `.post-card__header`, `.btn--primary`, `.sidebar__item--active` |
| **Nesting** | Every component file uses SCSS nesting |
| **@use / @forward** | Module system throughout (no deprecated `@import`) |
| **@for loop** | Staggered animation delays in post cards and stories |
| **Responsive** | `respond-to()` mixin wrapping all breakpoints |

---

## 🧩 Component API

### `<Button>`
```jsx
<Button variant="primary" size="sm">Follow</Button>
<Button variant="outline">Cancel</Button>
<Button variant="ghost" icon>
  <IconSvg />
</Button>
<Button variant="gradient" size="lg" block>Post</Button>
<Button variant="danger" loading>Deleting…</Button>
```

### `<PostCard>`
Receives a `post` object — handles like toggle, formatted counts, hashtag parsing, story rings.

### `<Sidebar>`
Receives `navItems[]`, `user`, optional `onNavChange` callback.

---

## ✅ Requirement Checklist

- [x] Left Sidebar with nav (Home, Explore, Messages, Bookmarks, Profile)
- [x] Active + hover states on sidebar items
- [x] Center Feed with posts
- [x] Right Sidebar (suggestions + trending)
- [x] Navbar (logo, search, avatar)
- [x] PostCard: avatar, name, text, image, Like ❤️ Comment 💬 Share 🔁
- [x] Story / Highlights horizontal scroll with circular avatars
- [x] Button component: primary, outline, ghost, danger, gradient, icon
- [x] Structured SCSS: abstracts / base / components / layout / pages
- [x] Variables ✓ Mixins ✓ Functions ✓ BEM ✓ Nesting ✓
- [x] No inline styles
- [x] No random class names
- [x] No monolithic SCSS file
