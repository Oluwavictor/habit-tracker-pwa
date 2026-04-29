const CACHE_VERSION = "v1";
const SHELL_CACHE = `habit-tracker-shell-${CACHE_VERSION}`;
const RUNTIME_CACHE = `habit-tracker-runtime-${CACHE_VERSION}`;

const APP_SHELL = [
  "/",
  "/login",
  "/signup",
  "/dashboard",
  "/manifest.json",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

//  Install: cache the app shell 
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) =>
        Promise.all(
          APP_SHELL.map((url) =>
            cache
              .add(new Request(url, { cache: "reload" }))
              .catch(() => null)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

//Activate: clean up old caches 
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) => key !== SHELL_CACHE && key !== RUNTIME_CACHE
            )
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

//  Fetch 
self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Only handle same-origin requests
  if (url.origin !== self.location.origin) return;

  // Navigation requests: network-first with shell fallback
  if (request.mode === "navigate") {
    event.respondWith(networkFirstNavigation(request));
    return;
  }

  // All other requests: stale-while-revalidate
  event.respondWith(staleWhileRevalidate(request));
});

// Network-first for navigation 
// Try network - cache - shell fallback
// This means redirects always work when online
const networkFirstNavigation = async (request) => {
  try {
    const response = await fetch(request);
    // Cache successful navigation responses for offline use
    const cache = await caches.open(RUNTIME_CACHE);
    cache.put(request, response.clone());
    return response;
  } catch {
    // Offline: try exact match first
    const cached = await caches.match(request);
    if (cached) return cached;

    // Fall back to cached shell root
    const shell = await caches.match("/");
    if (shell) return shell;

    // Last resort
    return new Response("Offline - please reconnect", {
      status: 503,
      headers: { "Content-Type": "text/plain" },
    });
  }
};

//  Stale-while-revalidate for assets 
// Serve from cache immediately, update cache in background
const staleWhileRevalidate = async (request) => {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = await cache.match(request);

  const networkPromise = fetch(request)
    .then((response) => {
      if (
        response &&
        response.status === 200 &&
        response.type === "basic"
      ) {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => null);

  // Return cached version immediately if available
  if (cached) return cached;

  // Otherwise wait for network
  const response = await networkPromise;
  if (response) return response;

  // Try shell cache as last resort
  const shellMatch = await caches.match(request);
  if (shellMatch) return shellMatch;

  return new Response("", { status: 504 });
};

//  Handle skip waiting message 
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});