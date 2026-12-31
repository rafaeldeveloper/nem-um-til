// Rede primeiro, cópia guardada quando não há internet. Só mexe nos caches deste livro.
const NOME='nem-um-til';
self.addEventListener('install',e=>e.waitUntil(caches.open(NOME).then(c=>c.addAll(['./','fontes/fontes.css'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('nem-um-til-')).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(NOME).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.open(NOME).then(async c=>await c.match(e.request)||await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?c.match('./'):Response.error()))))});
