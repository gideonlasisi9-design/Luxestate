# LuxEstate — Luxury Real Estate Platform

A production-quality, premium real estate frontend built with React, Vite, and Tailwind CSS. Browse luxury properties, filter and sort listings, save favorites, and explore detailed property pages — all backed by realistic mock data and polished with Framer Motion animations.

---

## Tech Stack

- **React 18** (JavaScript only, no TypeScript)
- **Vite** — build tool & dev server
- **React Router v6** — client-side routing
- **Context API** — state management (favorites, search/filters)
- **Tailwind CSS** — styling
- **Framer Motion** — animations & page transitions
- **React Icons** — iconography

---

## Project Structure

```
luxestate/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/              # (reserved for local images/fonts if added)
│   ├── components/          # Reusable UI components
│   │   ├── AgentCard.jsx
│   │   ├── Button.jsx
│   │   ├── EmptyState.jsx
│   │   ├── FavoriteButton.jsx
│   │   ├── FilterSidebar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── LocationCard.jsx
│   │   ├── Navbar.jsx
│   │   ├── Newsletter.jsx
│   │   ├── PropertyCard.jsx
│   │   ├── PropertyGallery.jsx
│   │   ├── PropertyGrid.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SearchBar.jsx
│   │   ├── StatsSection.jsx
│   │   └── Testimonials.jsx
│   ├── constants/
│   │   └── index.js          # Filter options, nav links, static config
│   ├── context/
│   │   ├── FavoritesContext.jsx   # Favorites state + localStorage persistence
│   │   └── SearchContext.jsx     # Search/filter/sort/view state
│   ├── data/
│   │   └── properties.js     # Mock property, agent, and testimonial data
│   ├── hooks/
│   │   ├── useDocumentTitle.js
│   │   ├── useProperties.js  # Filtering, sorting, similar properties
│   │   └── useScrollReveal.js
│   ├── layouts/
│   │   └── MainLayout.jsx    # Navbar + Footer + animated page outlet
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Favorites.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   ├── Properties.jsx
│   │   └── PropertyDetails.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx     # Route definitions
│   ├── services/             # (reserved for future API integration)
│   ├── styles/
│   │   └── index.css         # Tailwind layers, base styles, component classes
│   ├── utils/
│   │   └── index.js          # Formatters, helpers
│   ├── App.jsx                # Providers + Router root
│   └── main.jsx                # Entry point
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── vercel.json
├── netlify.toml
└── .eslintrc.cjs
```

---

## Pages

| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero, search bar, featured properties, locations, categories, why-choose-us, stats, testimonials, newsletter |
| `/properties` | Properties | Filterable/sortable grid or list of all listings |
| `/properties/:slug` | Property Details | Gallery, full info, amenities, pricing, agent card, similar properties |
| `/favorites` | Favorites | Saved properties (persisted in localStorage) |
| `/about` | About | Company story, values, timeline, team, stats |
| `/contact` | Contact | Contact form with validation, office info |
| `*` | 404 | Not found page |

---

## Installation

### Prerequisites
- **Node.js** v18 or higher
- **npm** v9 or higher (or yarn/pnpm if you prefer — adjust commands accordingly)

### Steps

1. **Extract/clone the project**, then move into the directory:
   ```bash
   cd luxestate
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.

4. **Build for production:**
   ```bash
   npm run build
   ```
   This outputs a production-ready bundle to the `dist/` folder.

5. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

6. **Lint the code:**
   ```bash
   npm run lint
   ```

---

## Deployment

### Deploying to Vercel

**Option A — Vercel CLI**
```bash
npm install -g vercel
vercel login
vercel
```
Follow the prompts. Vercel auto-detects the Vite framework. For production deploys:
```bash
vercel --prod
```

**Option B — Vercel Dashboard**
1. Push this project to a GitHub/GitLab/Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel will auto-detect the following settings (already configured via `vercel.json`):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

The included `vercel.json` ensures all client-side routes (e.g. `/properties/some-slug`) resolve correctly on refresh/direct navigation.

---

### Deploying to Netlify

**Option A — Netlify CLI**
```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

**Option B — Netlify Dashboard**
1. Push this project to a GitHub/GitLab/Bitbucket repository.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**.
3. Select your repository. Netlify will read the included `netlify.toml`, which sets:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
   - A redirect rule so all routes fall back to `index.html` (required for React Router).
4. Click **Deploy site**.

**Option C — Drag and drop**
1. Run `npm run build` locally.
2. Drag the resulting `dist/` folder into the Netlify dashboard's deploy zone.
   (Note: this method skips the redirect rule — only use it for quick previews, not production, unless you configure redirects manually in the Netlify UI under **Site settings → Build & deploy → Redirects**.)

---

## State Management Notes

- **Favorites** (`FavoritesContext`): persisted to `localStorage` under the key `luxestate_favorites`. Survives page refresh and browser restarts.
- **Search & Filters** (`SearchContext`): in-memory only (resets on refresh), drives the `/properties` page — type, status, location, bedrooms, price range, sort order, and grid/list view toggle.

---

## Customization Pointers

- **Colors & fonts:** edit `tailwind.config.js` (the `theme.extend.colors` and `fontFamily` blocks) — these map directly to the brief's color system (`primary`, `accent`, `background`, `dark-bg`, `text-main`) and typography (Poppins/Inter).
- **Mock data:** all properties, agents, and testimonials live in `src/data/properties.js`. Replace with a real API call in `src/services/` when ready — `useProperties.js` is the single hook to update.
- **Images:** currently sourced from Unsplash via URL. Swap in your own assets under `src/assets/` and update the `images` arrays in `properties.js`.

---

## Browser & Accessibility Support

- Fully responsive: mobile, tablet, desktop, large desktop (`sm`, `lg`, `xl`, `3xl` breakpoints in use).
- Semantic HTML landmarks (`header`, `main`, `footer`, `nav`, `aside`, `section`).
- Keyboard-navigable menus, modals (gallery lightbox), and forms.
- Visible focus states (`:focus-visible`) and `aria-*` attributes on interactive elements.
- Alt text on all images.

---

Built with care for a portfolio-worthy result. Happy shipping.
