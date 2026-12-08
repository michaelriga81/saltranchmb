# The Salt Ranch by Shelbi Aesthetics

Website for **saltranchmb.com**, a med spa in Baytown, TX. Built with Vite, React and Tailwind.

## Run locally

```bash
npm install
npm run dev
```

## Deploy (Cloudflare)

Deployed as a Cloudflare Worker serving static files, set up in `wrangler.jsonc`. `worker.js` only redirects www.saltranchmb.com to saltranchmb.com. Cloudflare builds from GitHub on every push to `main`:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

`npm run build` prerenders every page to its own HTML file (`dist/faq.html` and so on, served at `/faq`) with the right title, description, canonical link, social tags and structured data, then writes `dist/sitemap.xml` and `dist/404.html`. Search engines get full content without running JavaScript, and unknown addresses return a real 404.

## SEO

- Page titles, descriptions and structured data: `src/seo.ts`. New pages need an entry there to get their own tags and to be prerendered.
- Social share image: `public/og-image.jpg` (1200×630).
- The sitemap is generated at build time from `src/seo.ts`; don't add one to `public/`.

## Monthly updates

- **Promotions:** edit `src/data/promotions.ts`. The homepage specials section, the `/monthly-promotions` page, the top bar and the homepage banner all read from it.
- **Memberships:** edit `src/data/memberships.ts`.
- **Gallery:** edit `src/data/gallery.ts`.

## Pages

`/`, `/practice`, `/monthly-promotions`, `/membership`, `/gallery`, `/faq`, `/contact`, `/shop/gift-cards`, `/services/:id`, `/privacy-policy`, `/terms-of-service`
