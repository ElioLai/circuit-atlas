// Cache only the four local assets explicitly listed below.
// Use a scope-specific prefix so other experiments sharing this origin are untouched.
const scopeURL=self.registration.scope
const prefix='circuit-atlas-'+scopeURL+'-'
const version=prefix+'E15FE7D49B35CE47'
const main=new URL('index.html',scopeURL).href
const files=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(name=>new URL(name,scopeURL).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const store=await caches.open(version)
 await store.addAll(files.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys()){
  if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
 }
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET')return
 const incoming=new URL(req.url)
 incoming.hash=""
 const url=incoming.href===scopeURL?main:incoming.href
 if(!files.includes(url))return
 event.respondWith((async()=>{
  const store=await caches.open(version)
  return (await store.match(url))||fetch(req)
 })())
})


