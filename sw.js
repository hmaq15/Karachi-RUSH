const prefix='karachi-rush-1.5.8:'+self.registration.scope+':',build=prefix+'1';
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(build);
 await cache.addAll(['./index.html','./rush.webmanifest','./classic-1.4.7.html']);
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(let key of await caches.keys())if(key.startsWith(prefix)&&key!==build)await caches.delete(key);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url),root=self.registration.scope;
 if(e.request.method!=='GET'||!url.href.startsWith(root))return;
 const name=url.href.slice(root.length).split('?')[0]||'index.html';
 if(!['index.html','rush.webmanifest','classic-1.4.7.html'].includes(name))return;
 e.respondWith((async()=>{
 const c=await caches.open(build);
 try{
 const res=await fetch(e.request);
 if(res.ok)return res
 }catch{}
 return await c.match('./'+name)||Response.error()
 })())
});
