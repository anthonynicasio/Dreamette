# Dreamette Dinsmore Website

A playful, ice-cream-themed marketing site for **Dreamette Dinsmore**, a Black-owned Dreamette location at 6755 Dunn Ave Suite 325, Jacksonville, FL 32219. Winner of Jax Best Ice Cream 2025 by News4JAX.

Built with [Astro](https://astro.build).

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run build` | Build the production site to `./dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```
src/
├── components/     # Reusable UI (Header, Footer, Button, cards, forms, etc.)
├── data/site.ts    # ← Central place to edit business info, hours, menu, FAQs
├── layouts/        # BaseLayout with SEO meta + JSON-LD structured data
├── pages/          # One .astro file per page
└── styles/         # global.css design system (pastel palette, patterns)
```

## Updating content

Most content lives in `src/data/site.ts`:

- **Hours**: currently placeholders; update `hours` and `hoursNote`
- **Menu**: placeholder items/prices in the `menu` array
- **FAQs**: answers flagged `placeholder: true` need real info

## Photos & videos

Real photos from the shop's Instagram live in `src/assets/photos/` and are
wired up through `src/data/photos.ts` (Astro optimizes them at build time).
Short promo videos live in `public/videos/` and play on the Gallery page.
A few remaining dashed-border `ImagePlaceholder` tiles mark spots still
waiting on photos (owner portrait, cherry dip close-up, night storefront,
community booth).

## Before launch checklist

1. **Reviews**: the Home and Reviews pages show real Google reviews (lightly
   trimmed for length) stored in `src/data/site.ts`.
2. **Forms**: the contact, catering, and careers forms are placeholders.
   Connect them to a form service (Formspree, Netlify Forms, etc.) or email.
3. **Map**: replace `MapPlaceholder` components with a Google Maps embed.
4. **Domain**: update `site` in `astro.config.mjs` and the Sitemap URL in
   `public/robots.txt` with the real domain.
5. **Hours & menu**: hours match the storefront sign seen in an Instagram
   photo; confirm with the shop and update `src/data/site.ts`.
6. **Address**: the site uses 6755 Dunn Ave Suite 325 as provided, but some
   Instagram flyers say **6765** Dunn Ave. Confirm the correct street number.
