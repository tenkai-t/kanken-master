const scope=self.registration.scope
const ID='kanken-taisaku-k4-bb6b4bfe3d49'
const assets=['./material-00.js', './material-01.js', './material-02.js', './material-03.js', './material-04.js', './material-05.js', './material-06.js', './material-07.js', './material-08.js', './material-09.js', './material-10.js', './material-11.js', './material-12.js', './material-13.js', './material-14.js', './material-15.js', './material-16.js', './material-17.js', './material-18.js','./','./app.webmanifest','./icon192.png','./icon512.png']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(ID)
 await c.addAll(assets.map(url=>new Request(new URL(url,scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('kanken-taisaku-k4-')&&k!==ID)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(scope))return
 const short='./'+u.pathname.slice(new URL(scope).pathname.length)
 if(short==='./'||short==='./index.html')e.respondWith(caches.open(ID).then(c=>c.match('./')).then(r=>r||fetch(e.request)))
 else if(assets.includes(short))e.respondWith(caches.open(ID).then(c=>c.match(short)).then(r=>r||fetch(e.request)))
})
