/* Экран «Путь» и миры уровней: у каждого уровня свой цвет и своя скульптура */
const PWS=[{w:'a1',n:'A1',t:'С нуля',d:'первые слова, простые фразы о себе'},{w:'a2',n:'A2',t:'Элементарный',d:'прошлое, планы, сравнения'},{w:'b1',n:'B1',t:'Средний',d:'опыт, условия, пассив'},
 {w:'ielts',n:'IELTS',t:'Подготовка к экзамену',d:'от основы до пробного экзамена'},{w:'c1',n:'C1',t:'Для балла 7 и выше',d:'точность, формальный стиль, живая речь'}];
/* этапы пути каждого мира: уровень — один этап со всеми шагами, IELTS — все этапы без уровня */
PWS.forEach(p=>p.st=IE_PATH.map((x,i)=>i).filter(i=>IE_PATH[i].lv?IE_PATH[i].lv===p.n:p.w==='ielts'));
const LVW={A1:'a1',A2:'a2',B1:'b1',B2:'b2',C1:'c1'};
let PWI=null;                                  // открытый мир; null — тот, где сейчас ученик
const pwNow=()=>{const c=ieCurSt(),i=PWS.findIndex(p=>p.st.includes(c));return i<0?PWS.length-1:i};
function pwSteps(p){if(p.w!=='ielts')return ieSts(p.st[0]).map(x=>({...x,test:/^(kr|ex):/.test(x.k)}));
 return p.st.map(i=>{const x=IE_PATH[i],L=ieSts(i),n=L.filter(s=>s.ok).length,t=x.n.replace(/^IELTS: /,'');return{n:t[0].toUpperCase()+t.slice(1),d:x.d,ex:`${n} из ${L.length} шагов`,f:`ieStage(${i})`,ok:iePassed(i),test:!!x.end,i,L}})}
/* что откроет главная кнопка: сразу следующий урок, а не описание юнита */
function pwNext(x){if(x.L){const s=x.L.find(s=>!s.ok);return s?pwNext(s):{n:'Проверка этапа',f:`ieChk(${x.i})`}}
 const m=/^u:(.+)$/.exec(x.k||'');if(!m)return x;const k=U(m[1]).l.findIndex(v=>!v),li=k<0?TEST:k;return{...x,f:`startUnitLesson('${m[1]}',${li})`,ex:`урок ${li+1} из ${LESSONS.length}`,li}}
const PWK='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.500 6.500 12 13 4.500"/></svg>',PWG='<i><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.600v12.800c0 .8.900 1.300 1.600.8l9-6.400c.600-.4.600-1.200 0-1.600l-9-6.400C6.900 2.300 6 2.800 6 3.600z"/></svg></i>';
function pwCard(p,i){const st=pwSteps(p),c=st.findIndex(x=>!x.ok),n=st.filter(x=>x.ok).length;let b;
 if(c>=0){const x=pwNext(st[c]);b=[n||x.li?`Дальше: ${x.n}`:`Начать: ${x.n}`,x.f]}else b=i<PWS.length-1?[`Пройдено. Дальше: ${PWS[i+1].n}`,`pwOpen(${i+1})`]:['Повторить пройденное',"go('review')"];
 return`<article class="pw-w" data-w="${p.w}"><img src="img/${p.w}.webp" alt=""><div class="pw-c"><h2>${p.t}</h2><p>${p.d}</p><div class="pw-t" role="img" aria-label="Пройдено ${n} из ${st.length}">${st.map((x,j)=>`<i class="${x.ok?'ok':j===c?'now':''}"></i>`).join('')}</div><button class="pw-go" onclick="${b[1]}"><span>${esc(b[0])}</span>${PWG}</button></div></article>`}
function pwList(p){const st=pwSteps(p),f=st.findIndex(x=>!x.ok),c=f<0?st.length:f,hide=c>2&&f>=0;
 const pl=p.w!=='ielts'&&UNITS.some(u=>u.lvl===p.n&&U(u.id).placed);
 return(hide?`<button class="pw-m" aria-expanded="false" onclick="pwMore(this)"><span class="pw-k">${PWK}</span>Пройдено шагов: ${c}<em>Показать</em></button>`:'')
 +st.map((x,j)=>{const now=j===f,ex=now?(x.L?x.ex:pwNext(x).ex):x.ex;return`<button class="pw-r ${x.ok?'ok':now?'now':''} ${x.test?'test':''}" onclick="${x.f}" ${hide&&j<c?'hidden':''}><span class="pw-k">${x.ok?PWK:''}</span><span class="t"><b>${esc(x.n)}${x.ok?'<span class="vh">, пройдено</span>':''}</b><small>${esc(x.d)}${ex?`<br>${ex}`:''}</small></span></button>`}).join('')
 +(pl?'<div class="pw-n"><p>Часть галочек поставил тест на уровень. Можно снять их и пройти всё самому.</p><button class="btn g" onclick="ieZero()">Начать с самого начала</button></div>':'')}
function pwMore(b){const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);b.lastElementChild.textContent=o?'Скрыть':'Показать';let e=b.nextElementSibling;for(;e&&e.classList.contains('ok');e=e.nextElementSibling)e.hidden=!o}
/* цвет приложения и открытый мир */
function pwSet(i){PWI=i;const p=PWS[i];document.documentElement.dataset.w=p.w;document.querySelectorAll('.pw-l button').forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-pressed',j===i)});const s=$('#pws');if(s)s.innerHTML=pwList(p);barColor()}
function pwOpen(i){const b=$('#pwb');if(tab!=='ielts'){PWI=i;go('ielts');return}if(b)b.scrollTo({left:i*b.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});$('#view').scrollTo({top:0,behavior:'smooth'})}
function vPath(){if(PWI===null)PWI=pwNow();const i=PWI;
 $('#view').innerHTML=`<h1 class="vh">Путь</h1><section class="pw"><nav class="pw-l" aria-label="Уровень">${PWS.map((p,j)=>`<button onclick="pwOpen(${j})">${p.n}</button>`).join('')}</nav><div class="pw-box" id="pwb">${PWS.map(pwCard).join('')}</div></section><section class="pw-s" id="pws"></section>`;
 const b=$('#pwb');b.scrollLeft=i*b.clientWidth;pwSet(i);
 b.addEventListener('scroll',()=>{const w=b.clientWidth;if(!w||w!==b._w){b._w=w;return}const x=b.scrollLeft/w,k=Math.round(x);[...b.children].forEach((c,j)=>{const d=Math.max(-1,Math.min(1,x-j));c.firstElementChild.style.transform=d?`translateX(${d*34}%)`:''});if(k!==PWI&&PWS[k])pwSet(k)},{passive:true});b._w=b.clientWidth}
/* поворот экрана и смена ширины не должны сбивать открытый мир; пока приложение грузится, S ещё нет */
addEventListener('resize',()=>{if(typeof S==='undefined')return;const b=$('#pwb');if(b){b._w=b.clientWidth;b.scrollLeft=PWI*b.clientWidth}});
/* светлая или тёмная тема, цвет строки состояния */
const DKQ=matchMedia('(prefers-color-scheme:dark)');
function applyTheme(){const r=document.documentElement,t=S.theme||'auto';r.dataset.theme=t;r.classList.toggle('dk',t==='dark'||t==='auto'&&DKQ.matches);barColor()}
(DKQ.addEventListener?f=>DKQ.addEventListener('change',f):f=>DKQ.addListener(f))(()=>{if(typeof S!=='undefined')applyTheme()});
function barColor(){const o=!$('#lesson').classList.contains('hidden')?[$('#lesson'),'--deep']:tab==='ielts'&&$('#ix').classList.contains('hidden')?[document.documentElement,'--mid']:[document.documentElement,'--p-bg'],c=getComputedStyle(o[0]).getPropertyValue(o[1]).trim();if(c)document.querySelectorAll('meta[name=theme-color]').forEach(m=>m.content=c)}
/* мир урока: по уровню юнита, контрольной или экзамена, иначе — открытый сейчас */
const lesW=o=>LVW[o.exam||(o.unit&&o.unit.lvl)||(o.cp!==undefined&&BLOCKS[o.cp].lvl)||(o.q[0].k==='dlg'&&o.q[0].d.lvl)]||document.documentElement.dataset.w;
/* «Видео» живёт в «Курсе», «Словарь» — в «Практике» */
const SUBS={home:[['home','Юниты'],['video','Видео']],review:[['review','Тренировка'],['dict','Словарь']]},PAR={video:'home',dict:'review'};
const subHTML=t=>{const s=SUBS[PAR[t]||t];return s?`<div class="seg sub">${s.map(x=>`<button class="${x[0]===t?'on':''}" onclick="${x[0]===t?'':`go('${x[0]}')`}">${x[1]}</button>`).join('')}</div>`:''};
const lvlTiles=(cur,pc)=>{const ls=Object.keys(LVW);return`<div class="lvs">${[cur,...ls.filter(l=>l!==cur)].map(l=>`<button class="l-${l}" onclick="pwOpen(${Math.max(0,PWS.findIndex(p=>p.w===(l==='B2'?'ielts':LVW[l])))})" aria-label="${l}, ${pc(l)}%"><span>${pc(l)?`Пройдено <b>${pc(l)}%</b>`:'Не начат'}</span></button>`).join('')}</div>`};
