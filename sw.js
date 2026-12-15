const C='masareef-v1.2';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.json'].map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.delete('masareef-v1.1').then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
const r=e.request;
if(r.method==='GET'&&r.url.startsWith(self.registration.scope))e.respondWith(caches.open(C).then(c=>c.match(r)).then(hit=>hit||fetch(r)));
});
