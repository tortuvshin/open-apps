/**
 * Edge rules in front of the static site (dist/ is served by the assets
 * binding; this runs only for the routes listed in wrangler.jsonc
 * `run_worker_first`).
 *
 * Permanent redirects. Pages build as `/apps/vane/index.html`, so
 * `/apps/vane/` is the page. The assets binding answers `/apps/vane` and
 * `/apps/vane/index.html` with a 307 Temporary Redirect, which leaves the
 * variant URL in search results next to the real one; these are 301s.
 * `http://` is redirected here too, but only for the routes this Worker
 * runs on; files served straight from the assets binding (images,
 * scripts, robots.txt, llms.txt) need the zone's "Always Use HTTPS".
 *
 * Filter, sort and search URLs (`/apps/?sort=…&stack=…`) serve the same HTML
 * as the page without the query string. The page already points its
 * canonical at the clean URL and flips `meta robots` in the browser, but the
 * HTML a crawler receives first is indexable — so parameter URLs got indexed
 * with stale counts. The response header settles it before any rendering.
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    const redirect = permanentRedirect(url);
    if (redirect) return Response.redirect(redirect, 301);

    const response = await env.ASSETS.fetch(request);
    if (!url.search) return response;
    const type = response.headers.get("content-type") ?? "";
    if (!type.includes("text/html")) return response;
    const headers = new Headers(response.headers);
    headers.set("X-Robots-Tag", "noindex, follow");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};

/** The canonical form of `url` when it differs, else null. */
export function permanentRedirect(url) {
  const next = new URL(url);
  if (next.protocol === "http:") next.protocol = "https:";
  const last = next.pathname.split("/").pop() ?? "";
  if (last === "index.html") {
    next.pathname = next.pathname.slice(0, -last.length);
  } else if (last && !last.includes(".")) {
    // A last segment without a dot is a page, not a file.
    next.pathname += "/";
  }
  return next.href === url.href ? null : next.href;
}
