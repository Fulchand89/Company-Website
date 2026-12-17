export const primaryRoutes = [
  "/about",
  "/portfolio",
  "/testimonial",
  "/blog",
  "/careers",
  "/find-developer",
  "/contact",
];

const routeRequests = new Map();

export function warmDevRoute(href) {
  if (process.env.NODE_ENV !== "development" || !primaryRoutes.includes(href)) return;
  if (!routeRequests.has(href)) {
    // Next.js skips Link prefetch in development. HEAD compiles the route without
    // downloading its document or running browser-side data requests.
    const request = fetch(href, { method: "HEAD", cache: "no-store", priority: "low" })
      .then((response) => {
        if (!response.ok) routeRequests.delete(href);
      })
      .catch(() => routeRequests.delete(href));
    routeRequests.set(href, request);
  }
  return routeRequests.get(href);
}
