const scope=self.registration.scope,build='karachi-rush-1.8.4-city:0481d9d14a108a8e:'+scope+':1';
const paths=["index.html", "rush.webmanifest", "classic-1.4.7.html", "manifest-1.8.4.json", "game-184-0481d9d14a108a8e.part00.gzbin", "game-184-0481d9d14a108a8e.part01.gzbin", "game-184-0481d9d14a108a8e.part02.gzbin", "game-184-0481d9d14a108a8e.part03.gzbin", "game-184-0481d9d14a108a8e.part04.gzbin", "game-184-0481d9d14a108a8e.part05.gzbin", "game-184-0481d9d14a108a8e.part06.gzbin", "game-184-0481d9d14a108a8e.part07.gzbin", "game-184-0481d9d14a108a8e.part08.gzbin", "game-184-0481d9d14a108a8e.part09.gzbin", "game-184-0481d9d14a108a8e.part10.gzbin", "game-184-0481d9d14a108a8e.part11.gzbin", "game-184-0481d9d14a108a8e.part12.gzbin", "game-184-0481d9d14a108a8e.part13.gzbin", "game-184-0481d9d14a108a8e.part14.gzbin", "game-184-0481d9d14a108a8e.part15.gzbin", "game-184-0481d9d14a108a8e.part16.gzbin", "game-184-0481d9d14a108a8e.part17.gzbin", "game-184-0481d9d14a108a8e.part18.gzbin"];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(build);
 await cache.addAll(paths.map(path=>new Request('./'+path,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('karachi-rush-')&&key.includes(scope)&&key!==build)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||!url.href.startsWith(scope))return;
 const name=url.href.slice(scope.length).split('?')[0]||'index.html';
 if(!paths.includes(name))return;
 e.respondWith((async()=>{
  const cache=await caches.open(build);
  try{const res=await fetch(e.request,{cache:'no-cache'});if(res.ok){try{await cache.put('./'+name,res.clone())}catch{}return res}}catch{}
  return await cache.match('./'+name)||Response.error();
 })());
});
