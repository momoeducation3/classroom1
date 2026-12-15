// Minimaler Service Worker: macht die Seite als App installierbar.
// Er speichert absichtlich nichts zwischen, damit immer die neueste Version von GitHub kommt.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
