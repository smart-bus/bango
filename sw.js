const V=1798393647,C='bango-'+V,ST='7931e7eb9d62cba2',PRE=["icons/icon-192.png", "icons/apple-touch-icon.png", "katex/katex.min.css", "katex/katex.min.js", "fontsource/400.css", "fontsource/600.css", "fontsource/700.css", "katex/fonts/KaTeX_AMS-Regular.woff2", "katex/fonts/KaTeX_Caligraphic-Regular.woff2", "katex/fonts/KaTeX_Main-Bold.woff2", "katex/fonts/KaTeX_Main-Regular.woff2", "katex/fonts/KaTeX_Math-Italic.woff2", "katex/fonts/KaTeX_Size1-Regular.woff2", "katex/fonts/KaTeX_Size2-Regular.woff2", "katex/fonts/KaTeX_Size3-Regular.woff2", "katex/fonts/KaTeX_Size4-Regular.woff2", "fontsource/files/ibm-plex-sans-arabic-arabic-400-normal.woff2", "fontsource/files/ibm-plex-sans-arabic-arabic-600-normal.woff2", "fontsource/files/ibm-plex-sans-arabic-latin-400-normal.woff2", "fontsource/files/ibm-plex-sans-arabic-latin-600-normal.woff2"];
async function page(){const r=await fetch('./?v='+V,{cache:'no-store'});if(!r.ok)throw new Error('page '+r.status);
 const t=await r.text();if(!t.includes('name="bango-ver" content="'+V+'"'))throw new Error('stale page');return new Response(t,{headers:{'content-type':'text/html; charset=utf-8'}})}
async function install(){const c=await caches.open(C);if(!await c.match('./'))await c.put('./',await page());
 let old=null;for(const k of await caches.keys()){if(k==C)continue;const o=await caches.open(k),s=await o.match('__static');if(s&&await s.text()==ST)old=o}
 for(const f of PRE){if(await c.match(f))continue;const h=old&&await old.match(f);if(h){await c.put(f,h);continue}
  const r=await fetch(f,{cache:'no-cache'});if(!r.ok)throw new Error(f);await c.put(f,r)}
 try{const m=await fetch('manifest.webmanifest',{cache:'no-cache'});if(m.ok)await c.put('manifest.webmanifest',m)}catch(e){}
 await c.put('__static',new Response(ST));await self.skipWaiting()}
self.addEventListener('install',e=>e.waitUntil(install()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const HOME=new URL('./',self.location).pathname;
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.includes('/update/')||u.pathname.includes('/3d/')||/(privacy|terms)\.html$/.test(u.pathname))return;
 const home=u.pathname==HOME||u.pathname==HOME+'index.html';
 e.respondWith(caches.open(C).then(c=>c.match(home?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)).catch(()=>caches.match('./')))});
