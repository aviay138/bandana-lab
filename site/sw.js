const CACHE_PREFIX='bandana-lab:';
const CACHE=CACHE_PREFIX+'v11';
const paths=['./','./index.html','./style.css','./catalog.js','./games100.js','./scene.js','./data.js','./art.js','./app.js','./play.js','./manifest.webmanifest','./icon.svg','./icon-180.png','./icon-192.png','./icon-512.png',...['fredoka-hebrew-500','fredoka-hebrew-700','fredoka-latin-500','fredoka-latin-700','assistant-hebrew-400','assistant-hebrew-700','assistant-latin-400','assistant-latin-700'].map(f=>'./fonts/'+f+'-normal.woff2')];
self.addEventListener('install', e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(paths)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(CACHE_PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url); if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return;
 const key=e.request.mode==='navigate'?new URL('./index.html',self.registration.scope).href:url.href;
 e.respondWith(fetch(e.request).then(res=>{if(res.ok&&paths.some(p=>new URL(p,self.registration.scope).href===key)){const cp=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(key,cp)));}return res;}).catch(async()=>await caches.match(key) || Response.error()));
});
