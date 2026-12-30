// Service worker: tidak menyimpan cache lama.
self.addEventListener("install",e=>e.waitUntil(self.skipWaiting()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  await self.clients.claim();
  const tabs=await self.clients.matchAll({type:"window",includeUncontrolled:true});
  await Promise.all(tabs.map(tab=>tab.navigate(tab.url)));
})()));
self.addEventListener("fetch",e=>{
  if(e.request.method==="GET")e.respondWith(fetch(new Request(e.request,{cache:"no-store"})));
});
