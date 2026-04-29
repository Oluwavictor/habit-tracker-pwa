"use client";

import { useEffect } from "react";

const ServiceWorkerRegistration = () => {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;

    const register = async () => {
      try {
        // First unregister any old service workers that might be caching pages
        const registrations = await navigator.serviceWorker.getRegistrations();
        for (const reg of registrations) {
          const sw = reg.active ?? reg.installing ?? reg.waiting;
          if (sw) {
            // Check if it's our new version by checking the cache
            const cacheKeys = await caches.keys();
            const hasOldCache = cacheKeys.some(
              (key) => key !== "habit-tracker-v1" && key.startsWith("habit-tracker")
            );
            if (hasOldCache) {
              await reg.unregister();
              // Clear all old caches
              for (const key of cacheKeys) {
                await caches.delete(key);
              }
            }
          }
        }

        // Register the new service worker
        const registration = await navigator.serviceWorker.register("/sw.js", {
          updateViaCache: "none",
        });

        console.info("[SW] Registered, scope:", registration.scope);

        // Force immediate activation
        if (registration.waiting) {
          registration.waiting.postMessage({ type: "SKIP_WAITING" });
        }
      } catch (err) {
        console.warn("[SW] Registration failed:", err);
      }
    };

    // Register after page is fully loaded
    if (document.readyState === "complete") {
      register();
    } else {
      window.addEventListener("load", register);
      return () => window.removeEventListener("load", register);
    }
  }, []);

  return null;
};

export default ServiceWorkerRegistration;