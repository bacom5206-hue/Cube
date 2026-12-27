const N='cube-v20';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(['./','index.html'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cube-')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Open the saved copy at once, then refresh it for next time
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(N).then(async c=>{
const hit=await c.match(e.request),net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
if(!hit)return net;e.waitUntil(net.catch(()=>{}));return hit}))});
