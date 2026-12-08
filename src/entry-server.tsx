import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { AppShell } from "./App";
import { getPageMeta, headTags, allRoutes, sitemapRoutes, notFoundMeta, SITE_URL } from "./seo";

export function render(url: string) {
  const html = renderToString(
    <StaticRouter location={url}>
      <AppShell />
    </StaticRouter>
  );
  const meta = url === "/404" ? notFoundMeta : getPageMeta(url);
  return { html, head: headTags(meta) };
}

export { allRoutes, sitemapRoutes, SITE_URL };
