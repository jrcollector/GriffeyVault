const PREFIX='griffey-pwa-dev-';const CACHE=PREFIX+'1.8.0';
const FILES=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png','./apple-touch-icon.png','./favicon.png'];
const urls=FILES.map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(urls.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin||r.headers.has('Authorization'))return;const scope=self.registration.scope;if(r.mode==='navigate'&&(u.href===scope||u.href===new URL('index.html',scope).href)){e.respondWith(caches.open(CACHE).then(c=>c.match(urls[0])).then(v=>v||fetch(r)));return;}if(!urls.includes(u.href))return;e.respondWith(caches.open(CACHE).then(c=>c.match(u.href)).then(v=>v||fetch(r)));});
