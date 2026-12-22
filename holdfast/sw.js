// The game has moved. Retire the old service worker and leave the shared caches alone: the new address uses them.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
