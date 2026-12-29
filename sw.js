// 슬롯 손익 기록 오프라인 캐시. 파일을 바꾸면 VERSION을 올려 주세요.
const VERSION='slot-ledger-v3';
const FILES=['./','index.html','manifest.webmanifest','vendor/thinking-orbs/engine.es.js','vendor/thinking-orbs/index-B8WsUNf5.js','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(res=>{if(res.ok&&(new URL(e.request.url).origin===location.origin||/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(e.request.url))){const copy=res.clone();caches.open(VERSION).then(c=>c.put(e.request,copy))}return res}).catch(()=>hit);
    return hit||net;
  }));
});
