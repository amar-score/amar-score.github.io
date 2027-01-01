// Service worker: biarkan browser mengambil file langsung dari jaringan.
// Tidak mencegat request data pertandingan agar proses fetch tidak tertahan.
self.addEventListener("install",e=>e.waitUntil(self.skipWaiting()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  await self.clients.claim();
  const tabs=await self.clients.matchAll({type:"window",includeUncontrolled:true});
  await Promise.all(tabs.map(tab=>tab.navigate(tab.url)));
})()));
