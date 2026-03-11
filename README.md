# اقرئي — Ekraii Book Club

A full React website for **Ekraii**, a women-only book club based in Bizerte, Tunisia.

## Tech Stack

- **React 18** + **React Router v6**
- **Vite** (build tool)
- **CSS Modules** (no external CSS framework)
- Google Fonts: Cormorant Garamond, Scheherazade New, DM Sans

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, about snippet, how it works, values, online teaser, join CTA |
| `/about` | Full about page — name meaning, mission, visual identity, color swatches |
| `/sessions` | Sessions archive — filterable past + upcoming sessions |
| `/books` | Book archive — searchable, filterable by genre and language |
| `/join` | Join form + FAQ accordion |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

The dev server runs at **http://localhost:5173**

## Project Structure

```
ekraii/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx          # Entry point
    ├── App.jsx           # Router setup
    ├── index.css         # Global styles + CSS variables
    ├── hooks/
    │   └── useReveal.js  # IntersectionObserver scroll animation hook
    ├── components/
    │   ├── Nav.jsx / Nav.module.css
    │   ├── Footer.jsx / Footer.module.css
    │   └── Reveal.jsx / Reveal.module.css
    └── pages/
        ├── Home.jsx / Home.module.css
        ├── About.jsx / About.module.css
        ├── Sessions.jsx / Sessions.module.css
        ├── Books.jsx / Books.module.css
        └── Join.jsx / Join.module.css
```

## Brand Colors

| Name | Hex |
|------|-----|
| Blush Pink | `#e6c2bf` |
| Warm Cream | `#fff6ea` |
| Forest Green | `#26332c` |
| Rose | `#f6d4d2` |
| Stone Gray | `#737373` |

## Next Steps for Summer 2026

- [ ] Connect the Join form to a backend (e.g. Formspree, Supabase, or email)
- [ ] Add real session dates and book data
- [ ] Add Instagram feed embed
- [ ] Add online sessions page
- [ ] Add member spotlights / testimonials section
- [ ] SEO meta tags + Open Graph images
