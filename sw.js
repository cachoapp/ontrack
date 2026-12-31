// On Track. Sorgt dafür, dass die App ohne Internet läuft. © 2026 CachoApp.
const V='ontrack-1.5.2';
// Die Texterkennung wird erst beim ersten Gebrauch geladen und dann behalten
const O=/\/(ocr[\w.-]*\.js|deu\.traineddata\.gz)$/;
const D=['./','index.html','app.css','app.js','daten.js','titel.woff2','text.woff2','logo-180.png','logo-512.png','manifest.webmanifest','demo-mann.jpg','demo-frau.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(D.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ontrack-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(a=>{if(a.ok&&O.test(new URL(e.request.url).pathname))c.put(e.request,a.clone());return a}).catch(()=>e.request.mode==='navigate'?c.match('index.html'):Response.error()))))});

// Nachrichten: Der Versanddienst schickt nur einen Zeitpunkt. Der Text dazu liegt auf diesem Gerät.
const lies=()=>new Promise(ok=>{try{const r=indexedDB.open('ontrack',1);r.onupgradeneeded=()=>r.result.createObjectStore('d');r.onerror=()=>ok([]);r.onsuccess=()=>{try{const q=r.result.transaction('d').objectStore('d').get('erinn'),f=()=>{let l=[];try{l=JSON.parse(q.result)||[]}catch(e){}r.result.close();ok(l)};q.onsuccess=f;q.onerror=f}catch(e){ok([])}}}catch(e){ok([])}});
self.addEventListener('push',e=>e.waitUntil((async()=>{let p={};try{p=e.data.json()}catch(x){}
 const n=p.test?{titel:'Es funktioniert',text:'So melde ich mich ab jetzt bei dir.',art:'test'}:(await lies()).find(x=>x.t===p.t)||{titel:'Alles im grünen Bereich',text:'Gerade steht nichts an. Weiter so.',art:''};
 await self.registration.showNotification(n.titel,{body:n.text,icon:'logo-180.png',tag:n.art||'ontrack',lang:'de',data:{e:n.art}})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();const a=(e.notification.data||{}).e||'';e.waitUntil((async()=>{const l=await self.clients.matchAll({type:'window',includeUncontrolled:true});if(l.length){const c=await l[0].focus().catch(()=>null);(c||l[0]).postMessage({e:a});return}await self.clients.openWindow('./'+(a?'?e='+a:''))})())});
