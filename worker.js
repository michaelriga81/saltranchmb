// Sends www.saltranchmb.com to saltranchmb.com (one address for SEO); everything else is served from ./dist.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.saltranchmb.com") {
      url.hostname = "saltranchmb.com";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
