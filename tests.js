/* Вкладка «Задания»: тесты из файла (данные в tests_data.js).
   Прогресс: S.tq[номер] = 1 (верно) или 0 (ошибка). */
const TQ=TESTS.s.flat();
const TQR=TESTS.s.reduce((a,s)=>{const from=a.length?a[a.length-1][1]:0;a.push([from,from+s.length]);return a},[]);
const TQN=20;
/* часть повреждённых вопросов убрана из автопроверки — сдвигаем номера в прогрессе один раз */
function tqMigrate(){if(S.tqv===2||!TESTS.gone)return;const G=new Set(TESTS.gone),t={};
 Object.keys(S.tq||{}).forEach(k=>{const i=+k;if(!G.has(i))t[i-TESTS.gone.filter(g=>g<i).length]=S.tq[k]});
 S.tq=t;S.tqv=2;save()}
const tqDone=()=>Object.keys(S.tq||{}).length;
const tqWrong=()=>Object.keys(S.tq||{}).filter(i=>!S.tq[i]&&TQ[i]).map(Number);
function tqMark(i,ok){(S.tq=S.tq||{})[i]=ok?1:0;ok?S.ok++:S.no++;save()}

/* страница заданий: список, как в файле — номер, варианты A) B) C), объяснение под ответом */
let TQP=null;
/* номер вопроса — тот, что стоит в файле */
const TQNUM={};TQDOC.forEach(sec=>sec.forEach(b=>{if(b[0]==='q')TQNUM[b[1]]=b[2];if(b[0]==='m')TQNUM[b[3][0]]=b[2]}));
/* маленькая картинка к слову — показывается после ответа */
const TQPIC=Object.fromEntries(('shoe 👞,cap 🧢,t-shirt 👕,sweater 🧶,glove 🧤,tie 👔,skirt 👗,scarf 🧣,blouse 👚,jacket 🧥,grandmother 👵,aunt 👩,mother 👩‍👦,uncle 👨,pianist 🎹,baker 🥖,butcher 🥩,barber 💈,dentist 🦷,doctor 🩺,log 🪵,cushion 🛋️,remote control 📺,teaspoon 🥄,cups ☕,tray 🍽️,curtain 🪟,sofa 🛋️,ceiling 🏠,fire place 🔥,rug 🧶,sunny ☀️,raining 🌧️,thunder ⛈️,rainbow 🌈,winter ❄️,spring 🌷,summer 🏖️,autumn 🍂,foggy 🌫️,snow ❄️,taxes 🧾,fare 🚌,salary 💰,wages 💵,army 🪖,referee 🟨,beach 🏖️,galleries 🖼️,surgery 🏥,prescription 📝,uniforms 👮,ladder 🪜,pitch 🏟️,windscreen 🚗,headlights 💡,radiator 🌡️,oil 🛢️,bunch 🍌,jar 🫙,bottle 🍾,can 🥫,Bulldozer 🚜,Paver 🚧').split(',').map(x=>{const k=x.lastIndexOf(' ');return[x.slice(0,k),x.slice(k+1)]}));
/* перемешиваем только там, где правильный вариант почти всегда стоит первым (так в части файла и в сопоставлениях) */
function tqFirst(i){let n=0,z=0;for(let k=Math.max(0,i-10);k<Math.min(TQ.length,i+11);k++)if(TQ[k][1]){n++;if(!TQ[k][2])z++}return z>n*.8}
function tqOrder(i){const o=TQ[i][1];if(TQ[i][3]||!(i<22||tqFirst(i)))return o;
 return o.map((v,k)=>[((i+1)*7919+(k+1)*104729)%1009,v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1])}
function tqHead(q){const m=q.match(/^((?:match|find the|choose an|подбери|синоним|антоним)[^:]{0,110}):\s*(.+)$/i);return m?[m[1],m[2]]:['',q]}
function tqWhy(i){const r=TQP.res[i];if(!r)return'';const[,o,a]=TQ[i],ans=o?o[a]:a,why=(typeof TQW!=='undefined'&&TQW[i])||'',pic=TQPIC[ans];
 const q=TQ[i][0],gap=o&&q.split('___').length===2,full=gap?`<div class="tqfull">${esc(q).replace('___',()=>`<mark>${esc(ans)}</mark>`)} <button class="tqsay" onclick="tqSay(${i})" aria-label="Прослушать"><i class="ic spk"></i></button></div>`:'';
 return`<div class="tqw ${r.ok?'ok':'bad'}">${pic?`<span class="tqpic">${pic}</span>`:''}<b>${r.ok?'Верно.':'Ошибка. Правильно: '+esc(ans)+'.'}</b> ${full}<div class="tqex">${why?esc(why).replace(/^(Перевод|Почему|Запомни):/gm,'<b>$1:</b>'):'<i>Объяснение ещё не написано.</i>'}</div></div>`}
/* один диктор: записи audio/tq/номер.mp3, голос устройства не используется */
let TQA=null;
function tqSay(i){stopAll();
 TQA=new Audio(`audio/tq/${i}.mp3`);TQA.play().catch(e=>{if(e.name!=='AbortError')toast('Запись не загрузилась, нажми ещё раз')})}
/* условие для заданий из одного слова: в случайной выборке заголовка из файла не видно */
const TQHINT={};[[654,656,'Choose the synonyms:'],[1345,1345,'Choose the synonym:'],[1349,1349,'Choose the correct definition:'],[2289,2301,'Choose the correct plural form:'],[141,174,'Choose the synonym of the word in CAPITALS:'],[5086,5104,'Choose the synonym of the word in CAPITALS:'],[5228,5237,'Which part of the car is it?'],[1333,1333,'What does the word “boot” mean here?'],[1334,1335,'Which word matches the definition?'],[1336,1336,'Choose the synonym:'],[1337,1337,'Change into the Present Perfect:'],[1338,1338,'Open the brackets:'],[4777,4777,'Open the brackets:']].forEach(([a,b,h])=>{for(let i=a;i<=b;i++)TQHINT[i]=h});
function tqItem(i){const[q,o,a]=TQ[i],t=tqHead(q)[1].replace(/^the synonyms: /,''),r=TQP.res[i],no=TQNUM[i];
 const body=o?tqOrder(i).map((v,k)=>`<button class="opt ${r?(v===o[a]?'ok':v===r.g?'bad':''):''}" ${r?'disabled':''} data-v="${esc(v)}" onclick="tqPick(${i},this.dataset.v)">${String.fromCharCode(65+k)}) ${esc(v)}</button>`).join('')
  :`<div class="tqin"><input id="tqi${i}" autocomplete="off" autocapitalize="off" value="${r?esc(r.g):''}" ${r?'disabled':''} placeholder="впиши ответ"><button class="btn" ${r?'disabled':''} onclick="tqPick(${i},document.getElementById('tqi${i}').value)">Проверить</button></div>`;
 return`<div class="card tqq" id="tq${i}"><div class="tqt">${no?`<b>${esc(no)}.</b> `:''}${TQHINT[i]?`<small class="tqhint">${TQHINT[i]}</small>`:''}${esc(t)}</div><div class="tqo">${body}</div>${tqWhy(i)}</div>`}
/* сопоставление — одно задание с парами, как в файле */
function tqMatch(ids,title,no){const ans=[...new Set(ids.map(i=>TQ[i][1][TQ[i][2]]))].map((v,k)=>[((ids[0]+1)*7919+(k+1)*104729)%1009,v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
 return`<div class="card tqq" id="tqm${ids[0]}" data-m="${ids.join()}" data-t="${esc(title)}" data-n="${esc(no||'')}"><div class="tqt">${no?`<b>${esc(no)}.</b> `:''}${esc(title)}</div>${ids.map(i=>{const r=TQP.res[i],t=tqHead(TQ[i][0])[1];
  return`<div class="tqm" id="tq${i}"><div>${esc(t)}</div><select class="${r?(r.ok?'ok':'bad'):''}" ${r?'disabled':''} onchange="tqPick(${i},this.value)"><option value="">— выбери пару —</option>${ans.map(v=>`<option ${r&&r.g===v?'selected':''}>${esc(v)}</option>`).join('')}</select></div>${tqWhy(i)}`}).join('')}</div>`}
/* страницы раздела: около 20 заданий, в порядке файла */
const TQPG=TQDOC.map(sec=>{const pages=[];let cur=[],w=0;
 sec.forEach(b=>{let parts=[b];
  if(b[0]==='t'){parts=[];let c=[];b[1].split('\n').forEach(l=>{c.push(l);if(c.length>=40||(c.length>=18&&!l.trim())){parts.push(['t',c.join('\n')]);c=[]}});if(c.join('').trim())parts.push(['t',c.join('\n')])}
  parts.forEach(x=>{const u=x[0]==='x'?x[1].length*1.5:x[0]==='q'?1:x[0]==='m'?x[3].length/2:x[1].split('\n').length/4;
   if(cur.length&&w+u>22&&cur.some(y=>y[0]!=='t')){pages.push(cur);cur=[];w=0}else if(cur.length&&w+u>30){pages.push(cur);cur=[];w=0}
   cur.push(x);w+=u})});
 if(cur.length)pages.push(cur);return pages});
const tqIds=pg=>pg.flatMap(b=>b[0]==='q'?[b[1]]:b[0]==='m'?b[3]:[]);
function tqPage(){const{ids,title,set}=TQP;let h=`<button class="btn g" onclick="TQP=null;vTests();$('#view').scrollTop=0">‹ К разделам</button><h2 style="margin:14px 0 4px">${esc(title)}</h2><p class="mut" style="margin:0 0 12px;font-size:14px">Нажми на вопрос со значком — увидишь перевод</p>`;
 if(set){const[s,n]=set;TQPG[s][n].forEach(b=>{h+=b[0]==='t'?`<div class="card tqp">${esc(b[1].trim())}</div>`:b[0]==='q'?tqItem(b[1]):b[0]==='x'?b[1].map(tqx).join(''):tqMatch(b[3],b[1],b[2])});
  h+=`<div class="tqsw" data-tqset><button ${s||n?'':'disabled'} onclick="tqGo(-1)">‹</button><span>свайп по экрану — листать страницы</span><button ${n+1<TQPG[s].length||s+1<TQPG.length?'':'disabled'} onclick="tqGo(1)">›</button></div>`}
 else{let last=null;ids.forEach(i=>{const psg=TQ[i][3],head=tqHead(TQ[i][0])[0],key=head+'|'+(psg||'');
  if(key!==last){h+=(head?`<div class="sec">${esc(head)}</div>`:'')+(psg?`<div class="card tqp">${esc(psg)}</div>`:'');last=key}h+=tqItem(i)});
  h+=`<div class="two" id="tqend"><button class="btn g" onclick="TQP=null;vTests();$('#view').scrollTop=0">‹ К разделам</button><button class="btn" onclick="tqReport()">Итог</button></div>`}
 $('#view').innerHTML=h}
function tqPick(i,g){if(TQP.res[i])return;const[,o,a]=TQ[i];g=(g||'').trim();if(!g)return;
 const norm=x=>x.toLowerCase().replace(/[’‘]/g,"'"),ok=o?g===o[a]:norm(g)===norm(a);
 TQP.res[i]={g,ok};tqMark(i,ok);sfx(ok);const el=document.getElementById('tq'+i);
 if(el.classList.contains('tqm')){const c=el.closest('.tqq');c.outerHTML=tqMatch(c.dataset.m.split(',').map(Number),c.dataset.t,c.dataset.n)}else el.outerHTML=tqItem(i);
 const p=TQP;if(!p.set&&Object.keys(p.res).length===p.ids.length)setTimeout(()=>{if(TQP===p&&document.getElementById('tqend'))tqReport()},900)}
function tqStart(ids,title,set){if(!set&&!ids.length){toast('Здесь пока пусто');return}
 TQP={ids,title,set,res:{}};TQXR={};tqPage();$('#view').scrollTop=0}
function tqSet(s,n){tqStart(tqIds(TQPG[s][n]),`Раздел ${s+1}, страница ${n+1} из ${TQPG[s].length}`,[s,n])}
/* итог после случайных заданий и «моих ошибок» — окно поверх вопросов */
function tqReport(){if(!TQP||document.querySelector('.tqmod'))return;const n=TQP.ids.length,ok=Object.values(TQP.res).filter(r=>r.ok).length,bad=Object.keys(TQP.res).length-ok,done=ok+bad,err=TQP.title==='Мои ошибки'&&tqWrong().length;
 const m=document.createElement('div');m.className='tqmod';
 m.innerHTML=`<div class="card tqrep" role="dialog" aria-modal="true"><div class="tqpct">${done?Math.round(ok/done*100):0}%</div><p>${ok} верно · ${bad} с ошибкой${done<n?` · ${n-done} без ответа`:''}</p>
 <button class="btn" data-a="more">${err?'Ещё из ошибок':'Ещё '+TQN}</button><button class="btn g" data-a="see">Посмотреть ответы</button><button class="btn g" data-a="out">К разделам</button></div>`;
 m.onclick=e=>{const a=e.target===m?'see':e.target.dataset.a;if(!a)return;m.remove();
  if(a==='more')err?tqErrors():tqRandom();else if(a==='out'){TQP=null;vTests();$('#view').scrollTop=0}};
 document.body.appendChild(m)}
/* листание страниц свайпом; после последней страницы раздела — следующий раздел */
function tqGo(d){if(!TQP||!TQP.set)return;let[s,n]=TQP.set;n+=d;
 if(n<0){if(!s)return;s--;n=TQPG[s].length-1}else if(n>=TQPG[s].length){if(s+1>=TQPG.length)return;s++;n=0}
 tqSet(s,n);const v=$('#view');v.classList.remove('tql','tqr');void v.offsetWidth;v.classList.add(d>0?'tqr':'tql')}
let TQSW=null;
document.addEventListener('touchstart',e=>{const t=e.touches[0];
 TQSW=e.touches.length===1&&document.querySelector('#view [data-tqset]')&&e.target.closest('#view')&&!e.target.closest('input,textarea,select')?{x:t.clientX,y:t.clientY,at:Date.now()}:null},{passive:true});
document.addEventListener('touchend',e=>{if(!TQSW)return;const t=e.changedTouches[0],dx=t.clientX-TQSW.x,dy=t.clientY-TQSW.y,ms=Date.now()-TQSW.at;TQSW=null;
 if(ms<700&&Math.abs(dx)>70&&Math.abs(dx)>2*Math.abs(dy))tqGo(dx<0?1:-1)},{passive:true});
document.addEventListener('touchcancel',()=>TQSW=null,{passive:true});
document.addEventListener('keydown',e=>{if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&document.querySelector('#view [data-tqset]')&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))tqGo(e.key==='ArrowLeft'?-1:1)});
function tqRandom(){const fresh=TQ.map((_,i)=>i).filter(i=>(S.tq||{})[i]===undefined);
 tqStart(shuf(fresh.length?fresh:TQ.map((_,i)=>i)).slice(0,TQN),'Случайные задания')}
function tqErrors(){tqStart(shuf(tqWrong()).slice(0,TQN),'Мои ошибки')}

/* кнопки страниц рисуются только когда раздел раскрыт — их несколько сотен */
const TQO=new Set();
function tqGrid(s){const t=S.tq||{};return TQPG[s].map((pg,n)=>{const ids=tqIds(pg);let d=0,ok=0;ids.forEach(i=>{if(t[i]!==undefined){d++;ok+=t[i]}});
  const full=ids.length&&d===ids.length;
  return`<button class="pill ${full?'done':''}" onclick="tqSet(${s},${n})">стр. ${n+1}<small>${full?Math.round(ok/d*100)+'%':d?d+'/'+ids.length:'\u00a0'}</small></button>`}).join('')}
function tqToggle(el,s){if(el.open){TQO.add(s);const g=el.querySelector('.tqg');if(!g.innerHTML)g.innerHTML=tqGrid(s)}else TQO.delete(s)}

function vTests(){tqMigrate();if(WDP){wdPage();return}if(TQP){tqPage();return}const t=S.tq||{},done=tqDone(),err=tqWrong().length,ok=Object.values(t).filter(Boolean).length;
 let h=`<header class="top"><div><div class="hello">Итоговые тесты</div><h1>Задания</h1></div><div class="stats"><div><b>${done}</b>из ${TQ.length}</div><div><b>${done?Math.round(ok/done*100):0}%</b>верно</div></div></header>
 <p class="mut" style="margin:-6px 0 14px;font-size:14px">Весь файл «5000 English tests» по порядку. Ответов в файле не было — ключи составил ИИ, в них возможны ошибки.</p>
 <button class="card rowcard" onclick="wdOpen()"><span class="num">600</span><div><b>Слова: 30 юнитов</b><small>картинки, упражнения и рассказы</small></div><span class="arr">›</span></button>
 <button class="card rowcard" onclick="tqRandom()"><span class="num">${TQN}</span><div><b>Случайные задания</b><small>из тех, что ещё не решал</small></div><span class="arr">›</span></button>
 ${err?`<button class="card rowcard" onclick="tqErrors()"><span class="num" style="color:var(--bad)">${err}</span><div><b>Мои ошибки</b><small>уйдут отсюда после верного ответа</small></div><span class="arr">›</span></button>`:''}
 <div class="sec">По порядку, как в файле</div>`;
 TQR.forEach(([a,b],s)=>{let d=0;for(let i=a;i<b;i++)if(t[i]!==undefined)d++;
  h+=`<details class="card tqs" ${TQO.has(s)?'open':''} ontoggle="tqToggle(this,${s})"><summary><b>Раздел ${s+1}</b><small>${d} из ${b-a}</small></summary><div class="tqg">${TQO.has(s)?tqGrid(s):''}</div></details>`});
 $('#view').innerHTML=h}
