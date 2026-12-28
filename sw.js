// On Track. Sorgt dafür, dass die App ohne Internet läuft. © 2026 CachoApp.
const V='ontrack-1.2';
// Die Texterkennung wird erst beim ersten Gebrauch geladen und dann behalten
const O=/\/(ocr[\w.-]*\.js|deu\.traineddata\.gz)$/;
const D=['./','index.html','app.css','app.js','daten.js','titel.woff2','text.woff2','icon-180.png','icon-512.png','manifest.webmanifest','demo-mann.jpg','demo-frau.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(D.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ontrack-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(a=>{if(a.ok&&O.test(new URL(e.request.url).pathname))c.put(e.request,a.clone());return a}).catch(()=>e.request.mode==='navigate'?c.match('index.html'):Response.error()))))});
