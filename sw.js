// আগে ইন্টারনেট থেকে নতুন ফাইল, না পেলে জমানো ফাইল। তাই আপডেট আপলোড করলেই পৌঁছে যায়।
const C='al-amin';
const FILES=['./','index.html','config.js','manifest.webmanifest','mehman-192.png','mehman-512.png','mehman-maskable.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const k=res.clone();caches.open(C).then(c=>c.put(r,k))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
