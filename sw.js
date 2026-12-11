/* Monaco AI PWA — shell offline, cache-versioned */
const CACHE='monaco-ai-pwa-v3';
const SHELL=[
 './','./index.html','./manifest.webmanifest','./sw.js',
 './app-shell-1.b64','./app-shell-2.b64','./app-shell-3.b64','./app-shell-4.b64','./app-shell-5.b64',
 './icons/icon-192.png','./icons/apple-touch-icon.png'
];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(SHELL);
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys();
 await Promise.all(keys.filter(k=>k.startsWith('monaco-ai-pwa-')&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin!==self.location.origin)return;
 if(req.mode==='navigate'){
  event.respondWith((async()=>{
   try{const res=await fetch(req);if(res.ok)return res;}catch{}
   return (await caches.match('./index.html'))||Response.error();
  })());
  return;
 }
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const hit=await cache.match(req);
  if(hit)return hit;
  try{
   const res=await fetch(req);
   if(res.ok&&res.type==='basic')cache.put(req,res.clone());
   return res;
  }catch{return new Response('Conteúdo indisponível sem conexão.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}});}
 })());
});