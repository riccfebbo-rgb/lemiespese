// Funziona offline: tiene in cache il programma. Ad ogni apertura con internet scarica la versione nuova.
const C='spese-1.4.0';const FILES=['./','./index.html','./manifest.webmanifest','./spese-icon-180.png','./spese-icon-192.png','./spese-icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin+'/'))return; // i dati di GitHub non vanno mai in cache
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();if(r.ok&&!new URL(e.request.url).search.includes('code='))caches.open(C).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
