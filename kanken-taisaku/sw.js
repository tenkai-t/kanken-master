const scope=self.registration.scope
const ID='kanken-taisaku-k4-dae36dc6049a'
const sheets='kanken-taisaku-sheets-1'
const assets=Array.from({length:19},(_,i)=>`./material-${String(i).padStart(2,'0')}.js`)
assets.push('./','./app.webmanifest','./icon192.png','./icon512.png','./catalog-58.js','./catalog-2024-j.js')
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(ID)
 await cache.addAll(assets.map(path=>new Request(new URL(path,scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('kanken-taisaku-k4-')&&k!==ID)await caches.delete(k)
 await self.clients.claim()
})()))
async function pageImage(req){
 const c=await caches.open(sheets).catch(()=>null)
 const hit=await c?.match(req).catch(()=>null)
 if(hit)return hit
 const res=await fetch(req)
 if(c&&res.ok&&res.status===200&&/^image\/jpeg/i.test(res.headers.get('Content-Type')||'')){
  try{await c.put(req,res.clone())}catch{}
 }
 return res
}
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||!url.href.startsWith(scope))return
 let short='./'+url.pathname.slice(new URL(scope).pathname.length)
 if(short==='./index.html')short='./'
 if(assets.includes(short))e.respondWith(caches.open(ID).then(c=>c.match(short)).then(r=>r||fetch(e.request)))
 else if(/^\.\/exams\/P\d{4}-j?\d+-(pages|key)\d+\.jpg$/.test(short)&&!url.search)e.respondWith(pageImage(e.request))
})
