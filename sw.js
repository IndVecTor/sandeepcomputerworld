const CACHE_NAME = "scw-erp-pwa-v6";
const CORE_ASSETS = [
  "/",
  "/index.html",
  "/services.html",
  "/about.html",
  "/contact.html",
  "/login.html",
  "/dashboard.html",
  "/billing.html",
  "/inventory.html",
  "/customers.html",
  "/cctv-planner.html",
  "/reports.html",
  "/workshop.html",
  "/hr-staff.html",
  "/css/style.css",
  "/css/erp.css",
  "/js/core.js",
  "/js/public-data.js",
  "/js/billing-engine.js",
  "/js/erp-modules.js",
  "/manifest.json"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((networkRes) => {
        const resClone = networkRes.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, resClone));
        return networkRes;
      })
      .catch(() => caches.match(event.request))
  );
});