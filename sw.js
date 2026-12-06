/* HIRKA 2.6.1: versioned shell and independent studio route. */
const CACHE_NAME='hirka-app-shell-studio-2-6-1';
const ASSETS=['./','./index.html','./studio.html','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('hirka-app-shell-')&&k!==CACHE_NAME).map(k=>caches.delete(k)))),self.clients.claim()])));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;if(r.mode==='navigate'){let key=u.pathname.endsWith('/studio.html')?'./studio.html':'./index.html';event.respondWith(fetch(r).then(async response=>{if(response.ok){try{let c=await caches.open(CACHE_NAME);await c.put(key,response.clone())}catch{}}return response}).catch(async()=>await caches.match(key)||Response.error()));return}event.respondWith(fetch(r).catch(async()=>await caches.match(r)||Response.error()))});
