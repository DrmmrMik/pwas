// Runs inside the service worker. This address was Piano Flash's: on a phone that still has it, don't wait for every
// window to close before taking over, or its icon would go on opening the old app. Later updates wait as usual.
self.addEventListener("install", (e) => {
  e.waitUntil(caches.keys().then((ks) => (ks.some((k) => k.startsWith("piano-flash")) ? self.skipWaiting() : undefined)));
});
