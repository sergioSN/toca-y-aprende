// @linked docs/specs/2026-12-06-mvp-design.md · TA-4
const root = new URL(self.registration.scope);
const prefix = 'toca-y-aprende:' + root.pathname + ':';
const cacheName = prefix + 'v13';
const shell = new URL('index.html',root).href;
const audio = ['circle','square','triangle','retry','good','done','trace-guide','greet','finish-track',
  ...['circle','square','triangle',...'AEIOU'].map(v=>'intro-'+v),
  ...Array.from({length:9},(_,i)=>['intro-'+(i+1),'find-'+(i+1)]).flat(),
  ...[...'AEIOU'].map(v=>'vowel-'+v),
  ...Array.from({length:10},(_,i)=>'number-'+(i+1))];
const assets = new Set(['index.html','style.css','app.mjs','game.mjs','art.mjs','platform.mjs','lesson.mjs','lesson-ui.mjs','trace.mjs','i18n.mjs',
  'manifest.webmanifest','fonts/fredoka-es.woff2','icons/tito.svg','icons/tito-apple.png','icons/tito-192.png','icons/tito-512.png',
  ...['','va/','en/'].flatMap(lang=>audio.map(v=>'audio/'+lang+v+'.mp3'))].map(path=>new URL(path,root).href));
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll([...assets].map(url=>new Request(url,{cache:'reload'})))));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys()) if(key.startsWith(prefix)&&key!==cacheName) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('message',event=>{if(event.data==='ACTIVATE')event.waitUntil(self.skipWaiting());});
self.addEventListener('fetch',event=>{
  const request = event.request, url = new URL(request.url);
  if(request.method!=='GET'||url.origin!==root.origin||!url.pathname.startsWith(root.pathname)) return;
  const isHome = request.mode==='navigate' &&
    (url.pathname===root.pathname || url.pathname===new URL(shell).pathname);
  if(!isHome&&!assets.has(url.href)) return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    const key=isHome?shell:url.href;
    const response=await cache.match(key);
    if(!response) return fetch(request);
    if(!request.headers.has('range')) return response;
    const body=await response.arrayBuffer();
    const m=/^bytes=(\d+)-(\d*)$/.exec(request.headers.get('range'));
    if(!m || Number(m[1])>=body.byteLength || (m[2] && Number(m[2])<Number(m[1])))
      return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+body.byteLength}});
    const start=Number(m[1]), end=Math.min(m[2]?Number(m[2]):body.byteLength-1,body.byteLength-1);
    return new Response(body.slice(start,end+1),{status:206,headers:{
      'Content-Range':'bytes '+start+'-'+end+'/'+body.byteLength,
      'Content-Length':String(end-start+1),'Content-Type':response.headers.get('content-type')||'audio/mpeg',
      'Accept-Ranges':'bytes',
    }});
  })());
});
