// Build-time prerender: writes a real HTML file for every page so search engines
// and link previews get the full content and the right <head> tags without running JavaScript.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");

const { render, allRoutes, sitemapRoutes, SITE_URL } = await import(pathToFileURL(ssrEntry).href);
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

if (!template.includes("<!--seo-head-->") || !template.includes('<div id="root"></div>')) {
  throw new Error("index.html is missing the <!--seo-head--> placeholder or the empty root div");
}

function page(url) {
  const { html, head } = render(url);
  return template.replace("<!--seo-head-->", head).replace('<div id="root"></div>', `<div id="root">${html}</div>`);
}

for (const url of allRoutes) {
  // Saved as faq.html (not faq/index.html) so Cloudflare serves /faq directly, matching the canonical URL.
  const file = url === "/" ? path.join(dist, "index.html") : path.join(dist, `${url.slice(1)}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(url));
}
fs.writeFileSync(path.join(dist, "404.html"), page("/404"));

const today = new Date().toISOString().slice(0, 10);
const priority = (u) => (u === "/" ? "1.0" : u === "/monthly-promotions" ? "0.9" : /privacy|terms/.test(u) ? "0.3" : "0.8");
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  sitemapRoutes.map((u) => `  <url><loc>${SITE_URL}${u}</loc><lastmod>${today}</lastmod><priority>${priority(u)}</priority></url>`).join("\n") +
  "\n</urlset>\n";
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);

fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`Prerendered ${allRoutes.length} pages + 404.html, sitemap with ${sitemapRoutes.length} URLs.`);
