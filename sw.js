// Hülle der Seite: erst Netz (immer die neueste Fassung), ohne Netz die letzte gespeicherte
const N='lf-huelle',D=['./','app.js','speicher.js','app.webmanifest'];
const frisch=async q=>{const r=await fetch(q,{cache:'no-cache'});if(!r.ok||r.redirected)return r;const h=new Headers(r.headers);h.set('cache-control','no-cache');return new Response(r.body,{status:r.status,statusText:r.statusText,headers:h})};
self.oninstall=e=>{try{e.addRoutes?.({condition:{requestMode:'navigate'},source:'fetch-event'})?.catch(()=>{})}catch{}e.waitUntil(caches.open(N).then(c=>Promise.all(D.map(async u=>{const r=await frisch(u);if(!r.ok)throw Error(u);await c.put(u,r)}))).then(()=>self.skipWaiting()))};
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.json'))return;
 e.respondWith(frisch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))};
