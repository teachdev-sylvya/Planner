/* Planner Devy — service worker: utamakan jaringan, pakai cache kalau offline */
const C="pdv-v67";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","jadwal.html","js/jadwal-host.js","rapor.html","js/rapor-host.js","rapor-app.html","rapor.webmanifest","rapor-192.png","jadwal.webmanifest","jadwal-192.png","app.css","js/store.js","js/planner.js","js/stiker-ekstra.js","js/kirim-bukunilai.js","js/gabung-lokal-wk.js","js/gabung-lokal-td.js","teacher.html","wakasek.html","tesis.html","teacher-192.png","wakasek-192.png","jspdf.js","devy.png","home.png","rp_logo_kota.jpg","rp_logo_smp.jpg","favicon.png","kop.png"]).catch(()=>{})))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
