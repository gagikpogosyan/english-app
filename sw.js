// Сеть в приоритете (обновления приходят сразу), без сети — из кэша.
// cache:'no-cache' — каждый раз сверяемся с сервером, а не берём старую копию из кэша браузера (GitHub Pages держит её 10 минут).
// Данные пользователя хранятся в localStorage и этим файлом не затрагиваются.
const C='english-v48';
const F=['./','index.html','course.js','texts.js','course_b1.js','extras.js','coach.js','course_b2c1.js','plus_a1.js','plus_a2.js','plus_b1.js','plus_b2c1.js','plus_b2.js','plus_c1.js','plus_core.js','gen.js','place_bank.js','place_why.js','place.js','ielts_data.js','ielts_path.js','ielts.js','ielts.css','fx.css','fx.js','video.js','video_ex.js','video_more.js','tests_data.js','tests_doc.js','words.js','words_a.js','words_b.js','words_c.js','words_d.js','words_e.js','tests_why.js','tests_why2.js','tests_why3.js','tests_ex.js','tests_ex2.js','tests_ru.js','tests_tr.js','tests.js','manifest.json','icon-180.png','icon-512.png',...[0,1,2,3,4].flatMap(l=>[0,1,2,3,4,5,6].map(n=>`audio/pl/${l}l${n}.mp3`))];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'no-cache'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.location.origin))return;
 e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r.status===200){const c=r.clone();caches.open(C).then(x=>x.put(q,c))}return r}).catch(()=>caches.match(q,{ignoreSearch:true})))});
