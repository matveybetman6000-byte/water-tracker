const C='water-v3';
const URLS=["./", "index.html", "manifest.json", "drop-192.png", "drop-512.png", "drop-touch.png", "drop-maskable.png", "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap", "https://cdn.tailwindcss.com/3.4.17", "https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js", "https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js", "https://cdn.jsdelivr.net/npm/lucide-react@0.383.0/dist/umd/lucide-react.min.js", "https://cdn.jsdelivr.net/npm/framer-motion@11.2.10/dist/framer-motion.js", "https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.24.7/babel.min.js"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(URLS.map(u=>fetch(u,u.startsWith('http')?{mode:'no-cors'}:{}).then(r=>c.put(u,r))))));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:e.request.mode==='navigate'})));});
self.addEventListener('notificationclick',e=>{e.notification.close();const add=e.action==='add';
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>x.url.startsWith(registration.scope));
if(!c)return clients.openWindow(add?'./?add=250':'./');if(add)c.postMessage('add250');return c.focus();}));});
