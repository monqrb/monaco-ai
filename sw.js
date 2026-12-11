/* Monaco AI — cache versionado do aplicativo e do pacote compactado. */
const CACHE_NAME = 'monaco-ai-shell-v4';
const APP_SHELL = [
  './', './index.html', './manifest.webmanifest', './sw.js',
  './icons/icon-192.png', './icons/icon-512.svg', './icons/icon-512-maskable.svg',
  './icons/apple-touch-icon.png', './icons/monaco-mark.png',
  './app-release-v2-1.b64', './app-release-v2-2.b64', './app-release-v2-3.b64',
  './app-release-v2-4.b64', './app-release-v2-5.b64', './app-release-v2-6.b64'
];
self.addEventListener('install', event => {
  event.waitUntil((async () => { const cache=await caches.open(CACHE_NAME); await cache.addAll(APP_SHELL); await self.skipWaiting(); })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => { const keys=await caches.keys(); await Promise.all(keys.filter(key=>key.startsWith('monaco-ai-shell-')&&key!==CACHE_NAME).map(key=>caches.delete(key))); await self.clients.claim(); })());
});
self.addEventListener('fetch', event => {
  const request=event.request;if(request.method!=='GET')return;const url=new URL(request.url);if(url.origin!==self.location.origin)return;
  if(request.mode==='navigate'){event.respondWith((async()=>{try{const response=await fetch(request);if(response&&response.ok){const cache=await caches.open(CACHE_NAME);cache.put('./index.html',response.clone())}return response}catch(error){return (await caches.match('./index.html'))||(await caches.match('./'))}})());return;}
  event.respondWith((async()=>{const cached=await caches.match(request);if(cached)return cached;try{const response=await fetch(request);if(response&&response.ok&&response.type==='basic'){const cache=await caches.open(CACHE_NAME);cache.put(request,response.clone())}return response}catch(error){return new Response('Conteúdo indisponível sem conexão.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}})());
});