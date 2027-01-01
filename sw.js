const VER='trivia-v1'; // subir en cada cambio
const FILES=['./','index.html','estilo.css','progreso.js','actualizacion.js','luilab-firma.js','fuentes/roboto.woff2','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VER).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('trivia-')&&k!==VER).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(VER).then(async c=>(await c.match(r,{ignoreSearch:true}))||fetch(r).catch(async()=>(r.mode==='navigate'&&await c.match('index.html'))||Response.error())))});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting()});
