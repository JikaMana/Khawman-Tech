# Khawman Technologies

Company website for **Khawman** and its technology division, **Khawman Technologies**.
A multi-page React site: Home, About, Services, Work and Contact.

## Stack

React 18, Vite, Tailwind CSS v4, React Router, react-helmet-async, lucide-react.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build to dist/
npm run preview    # serve the production build
npm run lint
```

Set `VITE_SITE_URL` (for example `https://your-domain.com`) at build time to emit
canonical and Open Graph URLs. Without it, those tags are omitted.

## Structure

```
public/
  brand/            Logo mark: green, black and white SVG, plus transparent PNGs
  favicon.svg       Adapts to light and dark browser tabs
  og-image.png      Social preview (1200x630)
src/
  config/site.js    Company name, contact details, navigation
  data/content.js   Services, work, principles and process copy
  pages/            Home, About, Services, Work, Contact
  sections/         Page building blocks (Hero, ServiceList, WorkList, ...)
  components/       Header, Footer, Layout, Logo, SEO, ScrollManager
  hooks/useReveal.js
  index.css         Design tokens and base styles
```

Edit copy in `src/data/content.js` and contact details in `src/config/site.js`.

## Brand

| Token    | Value     | Use                                         |
| -------- | --------- | ------------------------------------------- |
| `brand`  | `#174C3C` | Signature green: logo, highlights, actions  |
| `paper`  | `#FFFFFF` | Main background                             |
| `ink`    | `#111111` | Text and dark surfaces                      |

Type: **Source Serif 4** (display) and **Hanken Grotesk** (text), loaded from Google Fonts in `index.html`.

The logo is a symbol only. Use `khawman-mark.svg` on light backgrounds,
`khawman-mark-white.svg` on green or black, and `khawman-mark-black.svg` where one colour is required.

## Routing

Pages: `/`, `/about`, `/services`, `/work`, `/blog`, `/blog/:slug`, `/contact`.
Services are linked by section (`/services#mobile-apps`). The old `/project-cases` and
`/about-us` routes redirect to `/work` and `/about`. `netlify.toml` provides the SPA fallback.

## Blog

Articles are static and live in `src/data/posts.js` (no backend). Add a post by appending an
object with `slug`, `title`, `category`, `date`, `excerpt` and a `body` of blocks
(`p`, `h2`, `ul`, `quote`). Category filters, search, reading time and the table of
contents are generated from that data.

## Contact form

No backend is connected. Submitting the form opens the visitor's email app with the
message prefilled, addressed to the email in `src/config/site.js`. To send directly from the
page, connect a form service or API and replace `handleSubmit` in `src/sections/Contact.jsx`.
