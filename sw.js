// Hülle der Seite: erst Netz (immer die neueste Fassung), ohne Netz die letzte gespeicherte.
// Antwortet das Netz beim Öffnen nicht binnen 4 Sekunden, kommt die ganze Hülle aus dem Speicher, damit sich alte und neue Dateien nicht mischen
const N='lf-huelle',D=['./','design.js','sprache.js','app.js','speicher.js','qr.js','app.webmanifest','icon-192.png'];
const frisch=async q=>{const r=await fetch(q,{cache:'no-cache'});if(!r.ok||r.redirected)return r;const h=new Headers(r.headers);h.set('cache-control','no-cache');return new Response(r.body,{status:r.status,statusText:r.statusText,headers:h})};
self.oninstall=e=>{try{e.addRoutes?.({condition:{requestMode:'navigate'},source:'fetch-event'})?.catch(()=>{})}catch{}e.waitUntil(caches.open(N).then(c=>Promise.all(D.map(async u=>{const r=await frisch(u);if(!r.ok)throw Error(u);await c.put(u,r)}))).then(()=>self.skipWaiting()))};
self.onactivate=e=>e.waitUntil(self.clients.claim());
let ZAEH=0;const alt=q=>caches.match(q,{ignoreSearch:true});
self.onfetch=e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.json'))return;
 e.respondWith((async()=>{const nav=e.request.mode==='navigate';if(!nav&&Date.now()<ZAEH){const r=await alt(e.request);if(r)return r}if(nav)ZAEH=0;
 const netz=frisch(e.request).then(r=>{if(r.ok&&Date.now()>=ZAEH){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put(e.request,k)))}return r}).catch(()=>alt(e.request).then(r=>r||caches.match('./')));
 if(!nav)return netz;const da=await alt(e.request);if(!da)return netz;return Promise.race([netz,new Promise(f=>setTimeout(()=>{ZAEH=Date.now()+2e4;f(da)},4e3))])})())};
