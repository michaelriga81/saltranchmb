# The Salt Ranch by Shelbi Aesthetics

Website for **saltranchmb.com**, a med spa in Baytown, TX. Built with Vite, React and Tailwind.

## Run locally

```bash
npm install
npm run dev
```

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 20 or newer

Cloudflare Pages serves `index.html` for any page address it doesn't find, so page links such as `/faq` work without a redirects file.

## Monthly updates

- **Promotions:** edit `src/data/promotions.ts`. The homepage specials section, the `/monthly-promotions` page, the top bar and the homepage banner all read from it.
- **Memberships:** edit `src/data/memberships.ts`.
- **Gallery:** edit `src/data/gallery.ts`.
- **Sitemap:** `public/sitemap.xml`.

## Pages

`/`, `/practice`, `/monthly-promotions`, `/membership`, `/gallery`, `/faq`, `/contact`, `/shop/gift-cards`, `/services/:id`, `/privacy-policy`, `/terms-of-service`
