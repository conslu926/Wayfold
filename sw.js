// Keeps a copy of the page for travel without signal. A tiny question first: is there a newer one? If not, the copy opens at once.
const C='wayfold-1',tag=r=>(r?.headers.get('etag')||'').replace(/^W\//,''),after=(ms,v)=>new Promise(z=>setTimeout(()=>z(v),ms));
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{if(!await c.match('./'))await c.add('./')}).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||r.cache=='no-store'||new URL(r.url).origin!=location.origin)return;
 const page=r.mode=='navigate',key=page?new URL('./',self.registration.scope).href:r.url;
 const get=()=>{const n=fetch(page?key:r,{cache:'no-cache'}).then(async a=>{if(a.ok)await(await caches.open(C)).put(key,a.clone());return a});return n};
 let done;e.waitUntil(new Promise(z=>done=z));
 e.respondWith((async()=>{const old=await caches.match(key);if(!old){const n=get();n.then(done,done);return n}
  if(page){const h=await Promise.race([fetch(key,{method:'HEAD',cache:'no-store'}).catch(()=>null),after(3000,null)]);if(h?.ok&&tag(h)&&tag(h)==tag(old)){done();return old}}
  const n=get().then(a=>a.ok?a:old).catch(()=>old);n.then(done,done);return Promise.race([n,after(6000,old)])})())});
