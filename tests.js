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

function tqEx(i){const[q,o,a,psg]=TQ[i];
 if(!o)return{k:'type',tt:i,kind:'Грамматика',title:'Впиши форму глагола',sent:q,ans:a};
 return{k:'choice',tt:i,kind:'Тест',title:psg?'True или False?':'Выбери ответ',sent:q,opts:psg?o:shuf(o),ans:o[a],tf:psg?1:0,pass:psg}}
function tqStart(ids){if(!ids.length){toast('Здесь пока пусто');return}
 startLesson({q:ids.map(tqEx),label:'tests',hd:'Набор пройден'})}
function tqSet(s,n){const[a,b]=TQR[s],from=a+n*TQN;tqStart(Array.from({length:Math.min(TQN,b-from)},(_,i)=>from+i))}
function tqRandom(){const fresh=TQ.map((_,i)=>i).filter(i=>(S.tq||{})[i]===undefined);
 tqStart(shuf(fresh.length?fresh:TQ.map((_,i)=>i)).slice(0,TQN))}
function tqErrors(){tqStart(shuf(tqWrong()).slice(0,TQN))}

/* кнопки наборов рисуются только когда раздел раскрыт — их несколько сотен */
const TQO=new Set();
function tqGrid(s){const[a,b]=TQR[s],t=S.tq||{};let h='';
 for(let n=0;a+n*TQN<b;n++){const from=a+n*TQN,to=Math.min(b,from+TQN);let d=0,ok=0;
  for(let i=from;i<to;i++)if(t[i]!==undefined){d++;ok+=t[i]}
  const full=d===to-from;
  h+=`<button class="pill ${full?'done':''}" onclick="tqSet(${s},${n})">${from-a+1}–${to-a}<small>${full?Math.round(ok/d*100)+'%':d?d+'/'+(to-from):'\u00a0'}</small></button>`}
 return h}
function tqToggle(el,s){if(el.open){TQO.add(s);const g=el.querySelector('.tqg');if(!g.innerHTML)g.innerHTML=tqGrid(s)}else TQO.delete(s)}

function tqExtra(p){const P=15,x=TESTS.x,pages=Math.ceil(x.length/P);p=Math.max(0,Math.min(pages-1,p));
 openSheet(`<small>Без автопроверки, страница ${p+1} из ${pages}</small><h2 style="margin:4px 0 6px">Остальные задания из файла</h2>
 <p class="mut" style="font-size:15px;margin-top:0">Эти места файла нельзя проверить автоматически: сопоставления, порядок слов, вписывание, повреждённые вопросы. Реши письменно или вслух.</p>
 ${x.slice(p*P,(p+1)*P).map(([s,n,l])=>`<div class="card tqx"><small>Раздел ${s+1}${n?', № '+esc(n):''}</small>${l.map(t=>`<div>${esc(t)}</div>`).join('')}</div>`).join('')}
 <div class="two">${p?`<button class="btn g" onclick="tqExtra(${p-1})">‹ Назад</button>`:''}${p<pages-1?`<button class="btn g" onclick="tqExtra(${p+1})">Дальше ›</button>`:''}</div>`)}

function vTests(){tqMigrate();const t=S.tq||{},done=tqDone(),err=tqWrong().length,ok=Object.values(t).filter(Boolean).length;
 let h=`<header class="top"><div><div class="hello">Итоговые тесты</div><h1>Задания</h1></div><div class="stats"><div><b>${done}</b>из ${TQ.length}</div><div><b>${done?Math.round(ok/done*100):0}%</b>верно</div></div></header>
 <p class="mut" style="margin:-6px 0 14px;font-size:14px">Все задания из файла «5000 English tests». Ответов в файле не было — ключи составил ИИ, в них возможны ошибки.</p>
 <button class="card rowcard" onclick="tqRandom()"><span class="num">${TQN}</span><div><b>Случайные задания</b><small>из тех, что ещё не решал</small></div><span class="arr">›</span></button>
 ${err?`<button class="card rowcard" onclick="tqErrors()"><span class="num" style="color:var(--bad)">${err}</span><div><b>Мои ошибки</b><small>уйдут отсюда после верного ответа</small></div><span class="arr">›</span></button>`:''}
 <div class="sec">По порядку, как в файле</div>`;
 TQR.forEach(([a,b],s)=>{let d=0;for(let i=a;i<b;i++)if(t[i]!==undefined)d++;
  h+=`<details class="card tqs" ${TQO.has(s)?'open':''} ontoggle="tqToggle(this,${s})"><summary><b>Раздел ${s+1}</b><small>${d} из ${b-a}</small></summary><div class="tqg">${TQO.has(s)?tqGrid(s):''}</div></details>`});
 h+=`<button class="card rowcard" onclick="tqExtra(0)"><span class="num">${TESTS.x.length}</span><div><b>Остальное из файла</b><small>задания без автопроверки</small></div><span class="arr">›</span></button>`;
 $('#view').innerHTML=h}
