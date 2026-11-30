// Alte Adresse: Cache leeren und Service Worker abmelden (Spiel ist nach /Pfeilo/ umgezogen)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pfeilflucht-')).map(n=>caches.delete(n)))).then(()=>self.registration.unregister()).then(()=>self.clients.matchAll()).then(cs=>cs.forEach(c=>c.navigate('https://borisenok-hermann.github.io/Pfeilo/'))))});
