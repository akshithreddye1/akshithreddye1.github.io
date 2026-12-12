// Minimal service worker so the app can be installed and packaged as an Android app.
// It does not cache data: the workspace always loads fresh from Supabase.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
