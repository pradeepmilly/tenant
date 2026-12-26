/* Property Manager 5.4.0 — application shell only. Tenant data is not cached here. */
const PREFIX='property-manager:'+self.registration.scope+':', CACHE=PREFIX+'5.4.0';
const FILES=['index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png'];
const ROOT=new URL('./',self.registration.scope).href;
const URLS=FILES.map(f=>new URL(f,ROOT).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(URLS.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);await self.clients.claim()})()));
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE_UPDATE')self.skipWaiting()});
self.addEventListener('fetch',event=>{
 const r=event.request;if(r.method!=='GET')return;
 const u=new URL(r.url);if(u.origin!==self.location.origin)return;
 if(r.mode==='navigate'&&(u.origin+u.pathname===ROOT||u.origin+u.pathname===URLS[0])){
  event.respondWith(caches.open(CACHE).then(async c=>(await c.match(URLS[0]))||fetch(r)));return;
 }
 if(URLS.includes(u.href))event.respondWith(caches.open(CACHE).then(async c=>(await c.match(r))||fetch(r)));
});
