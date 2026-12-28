const C='wayfold-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add('./')).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 const key=r.mode=='navigate'?new URL('./',self.registration.scope).href:r.url;
 const net=fetch(r).then(async a=>{if(a.ok){const c=await caches.open(C);await c.put(key,a.clone())}return a});e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{const old=await caches.match(key);if(!old)return net;return Promise.race([net.catch(()=>old),new Promise(z=>setTimeout(()=>z(old),6000))])})())});
