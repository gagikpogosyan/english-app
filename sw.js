// Сеть в приоритете (обновления приходят сразу), без сети — из кэша.
// cache:'no-cache' — каждый раз сверяемся с сервером, а не берём старую копию из кэша браузера (GitHub Pages держит её 10 минут).
// Данные пользователя хранятся в localStorage и этим файлом не затрагиваются.
const C='english-v54',A='english-audio-1';
const F=['./','index.html','course.js','texts.js','course_b1.js','extras.js','coach.js','course_b2c1.js','plus_a1.js','plus_a2.js','plus_b1.js','plus_b2c1.js','plus_b2.js','plus_c1.js','plus_core.js','gen.js','place_bank.js','place_why.js','less_why.js','place.js','ielts_data.js','ielts_path.js','ielts.js','ielts.css','skills.js','ui.js','ui.css','fonts/geologica.woff2','img/a1.webp','img/a2.webp','img/b1.webp','img/b2.webp','img/ielts.webp','img/c1.webp','fx.css','fx.js','video.js','video_ex.js','video_more.js','tests_data.js','tests_doc.js','words.js','words_a.js','words_b.js','words_c.js','words_d.js','words_e.js','tests_why.js','tests_why2.js','tests_why3.js','tests_ex.js','tests_ex2.js','tests_ru.js','tests_tr.js','tests.js','voice.js','manifest.json','icon-180.png','icon-512.png',...[0,1,2,3,4].flatMap(l=>[0,1,2,3,4,5,6].map(n=>`audio/pl/${l}l${n}.mp3`))];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'no-cache'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==A).map(x=>caches.delete(x)))));self.clients.claim()});
/* Safari просит звук кусками (Range): отдаём нужный кусок из целого файла */
const part=async(q,r)=>{const m=/bytes=(\d+)-(\d*)/.exec(q.headers.get('range')||'');if(!m||!r)return r;const b=await r.arrayBuffer(),s=+m[1],e=m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1;
 return new Response(b.slice(s,e+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':`bytes ${s}-${e}/${b.byteLength}`,'Content-Length':e-s+1}})};
/* любой звук /audio/: скачиваем целиком, храним в отдельном кэше (он переживает обновления) и отдаём куском со статусом 206 — иначе iPhone отказывается играть.
   Сбой сети или отказ сервера — ещё две попытки */
const get=async u=>{let r,x;for(const w of [0,700,1800]){if(w)await new Promise(z=>setTimeout(z,w));try{r=await fetch(u);if(r.status===200||r.status===404)return r}catch(e){x=e}}if(r)return r;throw x};
const voice=async q=>{const c=await caches.open(A),u=q.url.split('?')[0];let r=await c.match(u)||await caches.match(u);if(!r){r=await get(u);if(r.status!==200)return r;await c.put(u,r.clone()).catch(()=>{})}return part(q,r)};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.location.origin))return;
 if(q.url.includes('/audio/')){e.respondWith(voice(q));return}
 e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r.status===200){const c=r.clone();caches.open(C).then(x=>x.put(q,c))}return r}).catch(()=>caches.match(q,{ignoreSearch:true})))});
