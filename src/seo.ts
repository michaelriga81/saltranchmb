// Per-page SEO: titles, descriptions, canonical URLs and structured data.
// Used in the browser by <SEO /> and at build time by scripts/prerender.mjs.

import { proceduresData } from "./pages/ProcedurePage";
import { faqs } from "./data/faqs";
import { glowExperience, laserSpecials, PROMO_MONTH, BOOKING_URL } from "./data/promotions";

export const SITE_URL = "https://saltranchmb.com";
export const SITE_NAME = "The Salt Ranch by Shelbi Aesthetics";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const BUSINESS_ID = `${SITE_URL}/#business`;

export type PageMeta = {
  title: string;
  description: string;
  path: string; // canonical path
  noindex?: boolean;
  jsonLd: object[];
};

const business = {
  "@context": "https://schema.org",
  "@type": ["MedicalSpa", "HealthAndBeautyBusiness"],
  "@id": BUSINESS_ID,
  name: SITE_NAME,
  alternateName: "The Salt Ranch",
  url: `${SITE_URL}/`,
  image: OG_IMAGE,
  logo: `${SITE_URL}/favicon.svg`,
  description:
    "Premier med spa in Mont Belvieu, TX offering Botox and neurotoxins, dermal fillers, Sciton lasers, microneedling, facials, peels, PRP, exosome hair restoration and wellness.",
  telephone: "+1-281-757-3250",
  email: "Shelbi@ShelbiAestheticsWellness.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4319 North Farm to Market 565 Road A",
    addressLocality: "Mont Belvieu",
    addressRegion: "TX",
    postalCode: "77523",
    addressCountry: "US",
  },
  areaServed: ["Mont Belvieu, TX", "Baytown, TX", "Dayton, TX", "Barrett, TX", "Crosby, TX"],
  founder: { "@type": "Person", name: "Shelbi Turner", jobTitle: "Founder & Lead Injector", honorificSuffix: "MSN, NP-C" },
  parentOrganization: { "@type": "Organization", name: "Shelbi Aesthetics", url: "https://shelbiaestheticswellness.com/" },
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: { "@id": BUSINESS_ID },
};

const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${SITE_URL}${it.path}`,
  })),
});

const promoOffers = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: `${PROMO_MONTH} Specials at The Salt Ranch`,
  url: `${SITE_URL}/monthly-promotions`,
  itemListElement: [
    { "@type": "Offer", name: glowExperience.name, price: glowExperience.price, priceCurrency: "USD", url: BOOKING_URL, seller: { "@id": BUSINESS_ID } },
    ...laserSpecials.map((s) => ({
      "@type": "Offer",
      name: s.name,
      price: s.price,
      priceCurrency: "USD",
      url: BOOKING_URL,
      seller: { "@id": BUSINESS_ID },
    })),
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.flatMap((c) =>
    c.questions.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.answer } }))
  ),
};

const T = (s: string) => `${s} | The Salt Ranch Med Spa`;

const staticPages: Record<string, Omit<PageMeta, "path"> & { path?: string }> = {
  "/": {
    title: "The Salt Ranch | Premier Med Spa in Mont Belvieu, TX",
    description:
      "The Salt Ranch by Shelbi Aesthetics is a premier med spa in Mont Belvieu, TX: Botox, fillers, Sciton lasers, microneedling, facials, PRP and wellness. Book a consultation.",
    jsonLd: [business, website],
  },
  "/practice": {
    title: T("About Our Practice & Team"),
    description:
      "Meet Shelbi Turner, MSN, NP-C, and the team at The Salt Ranch in Mont Belvieu, TX: 27+ years of nursing experience, industry trainer and regenerative aesthetics expert.",
    jsonLd: [breadcrumbs([{ name: "The Practice", path: "/practice" }])],
  },
  "/monthly-promotions": {
    title: T(`${PROMO_MONTH} Specials & Promotions`),
    description: `${PROMO_MONTH} specials at The Salt Ranch in Mont Belvieu, TX: The Shelbi Glow Experience for $${glowExperience.price}, plus BBL, Halo, Tribrid and Density laser specials with free ExoBlanc skincare.`,
    jsonLd: [promoOffers, breadcrumbs([{ name: `${PROMO_MONTH} Specials`, path: "/monthly-promotions" }])],
  },
  "/membership": {
    title: T("Med Spa Memberships & Forever Fresh Club"),
    description:
      "Med spa memberships in Mont Belvieu, TX: Forever Fresh Club Gold and Elite with quarterly Tox, laser perks and skin care savings, plus Good Skin Club, Wellness Base and more.",
    jsonLd: [breadcrumbs([{ name: "Memberships", path: "/membership" }])],
  },
  "/gallery": {
    title: T("Before & After Gallery"),
    description:
      "Real before and after results for PDO threads, dermal fillers, lip filler and Sciton laser treatments from the Shelbi Aesthetics team in Mont Belvieu, TX.",
    jsonLd: [breadcrumbs([{ name: "Before & After Gallery", path: "/gallery" }])],
  },
  "/faq": {
    title: T("Frequently Asked Questions"),
    description:
      "Answers about booking, deposits, cancellations, consultations, filler longevity, peel downtime and pre and post care at The Salt Ranch med spa in Mont Belvieu, TX.",
    jsonLd: [faqSchema, breadcrumbs([{ name: "FAQ", path: "/faq" }])],
  },
  "/contact": {
    title: T("Contact Us & Book an Appointment"),
    description:
      "Contact The Salt Ranch med spa at 4319 N FM 565 Rd, Mont Belvieu, TX 77523. Visits are by appointment only: call (281) 757-3250 or book online.",
    jsonLd: [business, breadcrumbs([{ name: "Contact", path: "/contact" }])],
  },
  "/shop/gift-cards": {
    title: T("Gift Cards"),
    description: "Holiday gift card specials at The Salt Ranch in Mont Belvieu, TX: $250 gift card for a $300 value, $500 for a $600 value and $800 for a $1,000 value. Redeemable for any treatment or product.",
    jsonLd: [breadcrumbs([{ name: "Gift Cards", path: "/shop/gift-cards" }])],
  },
  "/privacy-policy": {
    title: T("Privacy Policy"),
    description: "Privacy policy for The Salt Ranch by Shelbi Aesthetics.",
    jsonLd: [],
  },
  "/terms-of-service": {
    title: T("Terms of Service"),
    description: "Terms of service for The Salt Ranch by Shelbi Aesthetics.",
    jsonLd: [],
  },
};

// Alternate addresses that show the same page; their canonical points at the main one.
const aliases: Record<string, string> = {
  "/about": "/",
  "/services": "/",
  "/specials": "/monthly-promotions",
  "/about/galleries": "/gallery",
  "/about/faq": "/faq",
};

const clip = (s: string, n = 158) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/[,.;:]$/, "") + "…");

function procedureMeta(id: string): PageMeta | null {
  const p = proceduresData[id];
  if (!p) return null;
  const path = `/services/${id}`;
  return {
    title: T(`${p.name} in Mont Belvieu, TX`),
    description: clip(`${p.name} (${p.tagline}) at The Salt Ranch in Mont Belvieu, TX. ${p.overview}`),
    path,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: p.name,
        serviceType: p.tagline,
        description: p.overview,
        url: `${SITE_URL}${path}`,
        provider: { "@id": BUSINESS_ID },
        areaServed: ["Mont Belvieu, TX", "Baytown, TX"],
      },
      ...(p.faqs?.length
        ? [{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
          }]
        : []),
      breadcrumbs([{ name: "Procedures", path: "/services" }, { name: p.name, path }]),
    ],
  };
}

export const notFoundMeta: PageMeta = {
  title: T("Page Not Found"),
  description: "Sorry, that page could not be found.",
  path: "/404",
  noindex: true,
  jsonLd: [],
};

export function getPageMeta(pathname: string): PageMeta {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const canonical = aliases[clean] ?? clean;
  if (staticPages[canonical]) return { ...staticPages[canonical], path: canonical };
  const m = canonical.match(/^\/services\/([^/]+)$/);
  if (m) {
    const meta = procedureMeta(m[1]);
    if (meta) return meta;
  }
  return notFoundMeta;
}

// Every address to prerender at build time (canonical pages + aliases).
export const allRoutes: string[] = [
  ...Object.keys(staticPages),
  ...Object.keys(aliases),
  ...Object.keys(proceduresData).map((id) => `/services/${id}`),
];

// Canonical pages only, for the sitemap.
export const sitemapRoutes: string[] = [
  ...Object.keys(staticPages),
  ...Object.keys(proceduresData).map((id) => `/services/${id}`),
];

// Head tags as an HTML string, for the prerender script.
export function headTags(meta: PageMeta): string {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const url = `${SITE_URL}${meta.path === "/" ? "/" : meta.path}`;
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="robots" content="${meta.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}" />`,
    ...(meta.noindex ? [] : [`<link rel="canonical" href="${url}" />`]),
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="The Salt Ranch by Shelbi Aesthetics, premier med spa in Mont Belvieu, TX" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    ...meta.jsonLd.map((j) => `<script type="application/ld+json" data-seo>${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`),
  ];
  return tags.join("\n    ");
}
