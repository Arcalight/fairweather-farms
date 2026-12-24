// Keeps the big game files on the phone so only the first visit downloads them.
// Files with a hash in their name never change. Everything else is fetched fresh, with the saved copy as a fallback offline.
const CACHE='farm-files',KEEP=["engine.99962b2967.gz", "game.8a5d7adacb.gz", "index.e3f56ee40e.js"];
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);
 for(const r of await c.keys()){const n=new URL(r.url).pathname.split('/').pop();if(/\.[0-9a-f]{10}\./.test(n)&&!KEEP.includes(n))await c.delete(r)}
 await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const fixed=/\.[0-9a-f]{10}\./.test(u.pathname);
 e.respondWith((async()=>{const c=await caches.open(CACHE);
  if(fixed){const hit=await c.match(e.request);if(hit)return hit}
  try{const r=await fetch(e.request,fixed?{}:{cache:'no-cache'});if(r.ok)e.waitUntil(c.put(e.request,r.clone()).catch(()=>{}));return r}
  catch(x){const hit=await c.match(e.request,{ignoreSearch:true});if(hit)return hit;throw x}})())});
