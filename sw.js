// Rede primeiro (para receber atualizações); sem internet, usa a cópia guardada.
const C='treino-re-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icone-192.png','icone-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // no-cache: sempre confere com o servidor se há versão nova
  const meu=e.request.url.startsWith(self.location.origin);
  e.respondWith((meu?fetch(e.request,{cache:'no-cache'}):fetch(e.request)).then(r=>{
    if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}
    return r;
  }).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))));
});
