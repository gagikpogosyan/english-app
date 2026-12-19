// Раздел IELTS: цель, оценка по частям, план на день, тренажёры Listening / Reading / Writing / Speaking, пробный экзамен.
// Данные пользователя — в S.ie (создаётся при первом открытии, старый прогресс не трогает).
'use strict';
const IESK={L:'Listening',R:'Reading',W:'Writing',S:'Speaking'},IERU={L:'аудирование',R:'чтение',W:'письмо',S:'речь'};
const IEW={},IEV={};                          // лексика: по теме и по ключу карточки
IE_VOC.forEach(([id,,t])=>{IEW[id]=t.split('\n').map((l,i)=>{const p=l.split('|'),w={en:p[0],ru:p[1],ex:p[2],key:`i|${id}|${i}`};IEV[w.key]=w;return w})});
document.body.insertAdjacentHTML('beforeend','<div id="ix" class="hidden"><header class="lh"><button id="ixx" aria-label="Закрыть">✕</button><b id="ixh"></b><span id="ixt"></span></header><nav id="ixn"></nav><section id="ixb"></section><footer id="ixf"></footer></div>');

/* ===== состояние и баллы ===== */
function ieS(){const d={goal:6.5,type:'A',date:'',min:30,res:[],done:{},dr:{},ty:{},mk:{},le:{},dl:{},st:{}};if(!S.ie)S.ie={};for(const k in d)if(S.ie[k]===undefined)S.ie[k]=d[k];return S.ie}
const ieR5=x=>Math.round(x*2)/2,ieF=b=>b==null?'—':b.toFixed(1);
/* перевод числа верных из 40 в балл: 5, 6, 7 и 8 — по ориентирам ielts.org, половинки между ними — приблизительно */
const IE_T={L:[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5]],
 R:[[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5]]};
const ieRaw=(sk,raw)=>{const x=IE_T[sk].find(x=>raw>=x[0]);return x?x[1]:2};
/* балл по части: L и R — по последним 40 вопросам (только первая попытка), W и S — среднее трёх последних работ; балл с настоящего пробника важнее */
function ieBand(sk){const rs=ieS().res.filter(r=>r.s===sk&&!r.rep).reverse();if(!rs.length)return null;if(rs[0].man)return{b:rs[0].b,n:40};
 if(sk==='L'||sk==='R'){let ok=0,n=0;for(const r of rs){if(r.man||n>=40)break;ok+=r.ok;n+=r.n}return{b:ieRaw(sk,Math.round(ok/n*40)),n}}
 const x=rs.filter(r=>!r.man).slice(0,3);return{b:ieR5(x.reduce((a,r)=>a+r.b,0)/x.length),n:40}}
const ieN=sk=>((S.ie||{}).res||[]).filter(r=>r.s===sk&&!r.man).length;
const ieMockDone=()=>{const m=(S.ie||{}).mk||{};return['L','R','W','S'].every(k=>m[k]!=null)};
const ieAvg=bs=>ieR5(bs.reduce((a,b)=>a+b,0)/bs.length);
const IE_CEFR={A1:['до 3',2.5],A2:['около 3.5',3.5],B1:['4–5',4.5],B2:['5.5–6.5',6],C1:['7–8',7.5]};
function ieRec(r){const s=ieS();r.d=today();s.res.push(r);if(s.res.length>300)s.res.shift();save()}
function ieMark(k){const s=ieS();if(s.pl&&s.pl.d===today()){s.pl.k[k]=1;save()}}
function ieHook(L,acc){if(!S.ie)return;const s=ieS();if((L.iel||L.chk!==undefined)&&acc<80)L.hd=L.iel?'Урок пока не засчитан':'Проверка пока не сдана';
 if(L.iel){s.le[L.iel]=Math.max(s.le[L.iel]||0,acc);save();return acc>=80?'Урок засчитан, можно идти дальше по пути.':'Для зачёта нужно 80%. Перечитай правило и попробуй ещё раз.'}
 if(L.chk!==undefined){if(acc>=80){s.st[L.chk]=1;save();return`Этап засчитан. Дальше: «${esc(IE_PATH[L.chk+1].n)}».`}return'Нужно 80%. Повтори уроки этапа: ошибки ниже показывают, какие именно.'}
 if(L.drk){s.dl[L.drk]=Math.max(s.dl[L.drk]||0,acc);save()}
 if(L.ie)ieMark(L.ie);else if(L.unit||L.cp!==undefined||L.exam)ieMark('c')}

/* ===== план на день: слабая часть чаще остальных; сначала те, по которым ещё нет оценки ===== */
function iePlan(){const s=ieS();if(s.pl&&s.pl.d===today()&&'st' in s.pl)return s.pl;const nx=ieNow();
 const o=['L','R','W','S'].map(k=>[k,(ieBand(k)||{b:0}).b]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
 const left=IE_VOC.map(v=>[v[0],IEW[v[0]].filter(w=>!S.srs[w.key]).length]).find(x=>x[1]);
 s.pl={d:today(),k:(s.pl&&s.pl.d===today()&&s.pl.k)||{},st:nx?nx.k:null,s:o[0]&&!ieBand(o[0])?o[0]:o[[0,1,0,2,3,0,1][today()%7]],v:left?left[0]:rnd(IE_VOC)[0],p:today()%2?'par':'lang'};save();return s.pl}
function ieCourse(){const n=nextStep();if(!n)return['Повторение','карточки, которые пора вспомнить',"go('review')"];
 if(n.u)return[`Курс: ${n.u.t}`,`${n.b.lvl}, урок «${LESSONS[n.li].n}»`,`startUnitLesson('${n.u.id}',${n.li})`];
 return n.cp!==undefined?[`Контрольная ${n.cp+1}`,n.b.n,`openCheck(${n.cp})`]:[`Экзамен ${n.ex}`,EXF[n.ex],`openExam('${n.ex}')`]}
function ieSetName(sk){const s=ieS(),x=ieNext(sk);return sk==='L'?`Part ${x.part}: ${x.t}`:sk==='R'?x.t:sk==='W'?(x.y?`эссе, ${x.y.toLowerCase()}`:x.t):x.t}
function ieNext(sk){const s=ieS(),fresh=a=>a.find(x=>!s.done[x.id]&&!x.mock)||a.find(x=>!s.done[x.id])||a[today()%a.length];
 if(sk==='L')return fresh(IE_LIST);if(sk==='R')return fresh(IE_READ);if(sk==='S')return fresh(IE_S2);
 const one=s.type==='A'?IE_W1:IE_WG;return ieN('W')%3===2?fresh(one):fresh(IE_W2)}
function ieGo(sk,id){closeSheet();if(sk==='L'||sk==='R')ieTest(sk,[id]);else if(sk==='W')ieWrite([id]);else ieSpeak(id)}

/* ===== главный экран ===== */
function vIelts(){const s=ieS(),bs={};['L','R','W','S'].forEach(k=>bs[k]=ieBand(k));const kn=Object.values(bs).filter(Boolean).map(x=>x.b),p=iePlan();
 const cf=IE_CEFR[S.plv],now=kn.length?ieAvg(kn):null,dl=s.date?Math.ceil((new Date(s.date+'T12:00')-Date.now())/864e5):null;
 const c=ieCourse(),vn=IE_VOC.find(v=>v[0]===p.v)[1];
 const it=[['s',`${IESK[p.s]}: ${IERU[p.s]}`,ieSetName(p.s),`ieGo('${p.s}','${ieNext(p.s).id}')`],['w',`Слова: ${vn}`,'8 слов в предложениях',`ieWords('${p.v}')`],
  ['p',p.p==='par'?'Перефразирование':'Язык эссе и графиков','10 коротких заданий',`ieDrill('${p.p}')`],['c',c[0],c[1],c[2]]];
 const now0=ieNow(),S0=p.st&&ieStep(p.st);
 if(S0&&!S0.c)it[0]=['st',S0.n,'шаг пути: '+S0.d,S0.f];
 const pl=S.pl&&S.pl.d===today()?S.pl:{},SY=['sy','Скажи по-английски','10 фраз вслух','startSay(1)'],TK=['t','Разговор о себе','3 вопроса, отвечаешь вслух','startTalk(1)'];Object.assign(p.k,{g:pl.g,sy:pl.s,t:pl.t});
 if(now0&&IE_PATH[now0.i].c){const un=UNITS.filter(unitDone).length,
   dl=now0.i===0?['be','beq','aan','pl','ps','psq'].slice(0,1+(un>>2)):now0.i===1?['ps','psq','pc','past','irr','cmp'].slice(0,3+Math.max(0,(un>>1)-9)):FOCUS,g=DRILLS.find(d=>d.id===dl[today()%dl.length]),due=dueKeys().length;
  it.splice(0,4,it[3],['g',`Грамматика: ${g.n}`,`20 предложений, ${g.d}`,`startDrill('${g.id}',1)`],...(due?[['r','Повторение',`карточек: ${due}`,'startReview(dueKeys().slice(0,15))']]:[]),...(now0.i?[SY,TK]:[]))}
 /* объём плана зависит от выбранных минут в день */
 if(s.min<30)it.splice(2);else if(s.min>=60){[SY,TK].forEach(x=>it.some(y=>y[0]===x[0])||it.push(x));if(s.min>=90&&!it.some(y=>y[0]==='s'||y[0]==='st'))it.push(['s',`${IESK[p.s]}: ${IERU[p.s]}`,ieSetName(p.s),`ieGo('${p.s}','${ieNext(p.s).id}')`]);if(s.min>=90&&!it.some(y=>y[0]==='w'))it.push(['w',`Слова: ${vn}`,'8 слов в предложениях',`ieWords('${p.v}')`])}
 p.k.st=S0&&S0.ok?1:0;
 const dn=it.filter(x=>p.k[x[0]]).length,m=s.mk,mn=['L','R','W','S'].filter(k=>m[k]!=null);
 const card=(k,t,d,f)=>`<button onclick="${f}"><b>${t}</b><small>${d}</small></button>`;
 $('#view').innerHTML=`<header class="top"><div><div class="hello">${dl!==null&&dl>=0?`до экзамена ${dl} ${days(dl)}`:'Подготовка к экзамену'}</div><h1 class="road">Road to IELTS ${ieF(s.goal)}</h1></div><div class="stats"><div><b>${streak()}</b>${days(streak())} подряд</div><div><b>${todayXP()}/${S.goal}</b>XP сегодня</div></div></header>
 ${isNew()?`<section class="today l-A2"><div class="nt">Весь путь открыт</div><p class="mut" style="margin:-6px 0 14px;font-size:15px">Иди по этапам от A1 или начни с любого. Тест на уровень по желанию: он подскажет, откуда начать.</p><button class="go" onclick="beginZero();startUnitLesson(UNITS[0].id,0)">Начать с первого урока</button><button class="lnk" style="margin-left:14px" onclick="startPlacement()">Пройти тест</button></section>`:''}
 <section class="today l-A2"><div class="bandrow"><div><b>${ieF(now)}</b><small>${now===null?'балла пока нет':kn.length<4?`сейчас, по ${kn.length} из 4 частей`:'сейчас, примерно'}</small></div><div><b>${ieF(s.goal)}</b><small>цель</small></div><button class="pill" style="margin-left:auto" onclick="ieGoal()">Настроить</button></div>
 <div class="lad">${['L','R','W','S'].map(k=>`<button onclick="ieSheet('${k}')"><span>${IESK[k]}</span><span class="tk">${bs[k]?`<i class="${bs[k].n<20?'low':''}" style="width:${bs[k].b/9*100}%"></i>`:''}<u style="left:${s.goal/9*100}%"></u></span><em>${bs[k]?ieF(bs[k].b):'—'}</em></button>`).join('')}</div>
 <p class="mut" style="font-size:13px;margin:8px 0 0">${now===null&&cf?`Твой уровень ${esc(S.plv)} — это обычно ${cf[0]} балла. Сделай по одному заданию из каждой части, и появится оценка.`:kn.length&&kn.length<4?`Ещё без оценки: ${['L','R','W','S'].filter(k=>!bs[k]).map(k=>IESK[k]).join(', ')}. После них станет видно, сколько осталось до цели.`:ieAdvice(now,dl)}</p></section>
 <div class="sec">План на сегодня, ${dn} из ${it.length}</div><div class="plan">${it.map((x,i)=>`<button class="li" onclick="${x[3]}"><span class="k">${i+1}</span><div><b>${esc(x[1])}</b><small>${esc(x[2])}</small></div><span class="chk ${p.k[x[0]]?'on':''}">${p.k[x[0]]?'✓':''}</span></button>`).join('')}</div>
 ${iePathHTML()}
 <div class="sec">Свободная практика: части экзамена</div><div class="trn">${card('L','Listening',`${IE_LIST.length} аудио с вопросами`,"ieSheet('L')")}${card('R','Reading',`${IE_READ.length} текстов с вопросами`,"ieSheet('R')")}${card('W','Writing','эссе, графики, письма',"ieSheet('W')")}${card('S','Speaking',`${IE_S2.length} карточек и вопросы`,"ieSheet('S')")}</div>
 <button class="card rowcard" onclick="ieMock()"><span class="num">${mn.length}/4</span><div><b>Пробный экзамен</b><small>${mn.length===4?`итог ${ieF(ieAvg(mn.map(k=>m[k])))}, можно пройти заново`:'все части на время, можно сдавать в разные дни'}</small></div><span class="arr">›</span></button>
 <div class="sec">Лексика по темам</div><div class="toc">${IE_VOC.map(v=>{const n=IEW[v[0]].filter(w=>S.srs[w.key]).length;return`<button class="unit" onclick="ieVoc('${v[0]}')"><span class="b"><b>${v[1]}</b><small>${IEW[v[0]].slice(0,3).map(w=>w.en).join(', ')}…</small></span><span class="st ${n===IEW[v[0]].length?'ok':''}">${n}/${IEW[v[0]].length}</span></button>`}).join('')}</div>
 <div class="sec">Язык экзамена</div><div class="trn">${card('','Перефразирование','найди ту же мысль другими словами',"ieDrill('par')")}${card('','Язык эссе и графиков','предлоги, связки, типичные ошибки',"ieDrill('lang')")}</div>
 ${s.res.length?`<div class="sec">Последние результаты</div><div class="secs">${s.res.slice(-6).reverse().map(r=>`<div><span>${IESK[r.s]}<small style="display:block">${esc(r.t||'')}${r.rep?', повтор':''}</small></span><b>${r.n?`${r.ok}/${r.n}`:ieF(r.b)}</b></div>`).join('')}</div>`:''}
 <button class="card rowcard" onclick="ieManual()"><span class="num">＋</span><div><b>Внести балл с другого пробника</b><small>официальный тест точнее, план учтёт его</small></div><span class="arr">›</span></button>
 <div class="sec">Официальные материалы</div><div class="toc">${[['Примеры заданий IELTS','ielts.org','https://ielts.org/take-a-test/preparation-resources/sample-test-questions'],['Подготовка IDP','ielts.idp.com','https://ielts.idp.com/prepare'],['British Council','takeielts.britishcouncil.org','https://takeielts.britishcouncil.org/']].map(x=>`<a class="alink" href="${x[2]}" target="_blank" rel="noopener"><div><b>${x[0]}</b><small>${x[1]}</small></div><span class="mut">↗</span></a>`).join('')}</div>
 <p class="mut" style="font-size:13px;margin:14px 2px">Баллы здесь приблизительные: задания авторские, а настоящий балл ставит только центр IELTS. Перед экзаменом обязательно пройди официальный пробник.</p>`}
function ieAdvice(now,dl){const s=ieS();if(now===null)return'Сделай по одному заданию из каждой части, и появится оценка.';const g=s.goal-now;
 if(g<=0)return'Ты на уровне цели. Закрепи результат пробным экзаменом и официальным пробником.';
 const h=Math.round(g*180/10)*10,w=Math.ceil(h/(s.min*7/60));let t=`До цели ${g.toFixed(1)} балла. Грубый ориентир — ${h} часов занятий, при ${s.min} минутах в день это около ${w>=9?Math.round(w/4.3)+' мес.':w+' нед.'}`;
 if(dl>0&&dl/7<w){const need=Math.ceil(h*60/dl/10)*10;t+=need<=240?` До экзамена меньше: нужно примерно ${need} минут в день.`:' До экзамена меньше времени: перенеси дату или снизь цель.'}return t}
function ieGoal(){const s=ieS();openSheet(`<h2>Цель IELTS</h2><p class="mut" style="font-size:15px;margin-top:0">Здесь ты говоришь приложению, к чему готовишься. От этого зависят план на день и прогноз.</p>
 <div class="sec">Общий балл</div><div class="seg" style="flex-wrap:wrap;margin:0">${[5,5.5,6,6.5,7,7.5,8].map(g=>`<button class="${s.goal===g?'on':''}" onclick="ieSet('goal',${g})">${g.toFixed(1)}</button>`).join('')}</div><p class="mut" style="font-size:14px;margin:8px 2px 0">Это жёлтая отметка на шкалах: видно, какой части до неё не хватает. Нужный балл смотри в требованиях вуза или визы.${s.goal>=7?' Для 7.0 и выше пройди в пути и последний этап, C1.':''}</p>
 <div class="sec">Вид экзамена</div><div class="seg" style="margin:0">${[['A','Academic'],['G','General Training']].map(g=>`<button class="${s.type===g[0]?'on':''}" onclick="ieSet('type','${g[0]}')">${g[1]}</button>`).join('')}</div><small style="display:block;margin-top:6px">${s.type==='A'?'Для учёбы в вузе. Task 1 — описание графика.':'Для работы и переезда. Task 1 — письмо. Тексты для чтения в приложении академические, они труднее, чем в General.'}</small>
 <div class="sec">Дата экзамена, если знаешь</div><input type="date" style="margin:0" value="${esc(s.date)}" onchange="ieS().date=this.value;save()">
 <p class="mut" style="font-size:14px;margin:8px 2px 0">Приложение посчитает, сколько дней осталось и хватит ли времени. Не знаешь дату, оставь пустой.</p>
 <div class="sec">Сколько минут в день</div><div class="seg" style="margin:0 0 18px">${[15,30,60,90,120].map(g=>`<button class="${s.min===g?'on':''}" onclick="ieSet('min',${g})">${g}</button>`).join('')}</div>
 <p class="mut" style="font-size:14px;margin:-8px 2px 18px">От этого зависит, сколько заданий будет в плане на день: сейчас ${s.min<30?'2 коротких':s.min<60?'обычный набор':s.min<90?'обычный набор и устная практика':'самый полный набор'}.</p>
 <button class="btn" onclick="closeSheet();render()">Готово</button>`)}
function ieSet(k,v){ieS()[k]=v;save();const y=$('#sc').scrollTop;ieGoal();$('#sc').scrollTop=y}
function ieManual(){openSheet(`<h2>Балл с пробника</h2><label class="mut">Часть<select id="mns">${Object.keys(IESK).map(k=>`<option value="${k}">${IESK[k]}</option>`).join('')}</select></label>
 <label class="mut" style="display:block;margin-top:12px">Балл<select id="mnb">${[...Array(15)].map((_,i)=>2+i/2).map(b=>`<option ${b===5?'selected':''}>${b.toFixed(1)}</option>`).join('')}</select></label><button class="btn" style="margin-top:18px" onclick="ieRec({s:$('#mns').value,b:+$('#mnb').value,man:1,t:'внесено вручную'});closeSheet();render()">Сохранить</button>`)}

/* ===== путь: этапы от A1 до экзамена ===== */
const ieFix=id=>ieS().type==='G'?({a1:'g1',a2:'g2',wr3:'wr3g',m3:'m3g'}[id]||id):id;
/* шаг пути: название, пояснение, действие, выполнен ли; c — шаг из общего курса */
function ieStep(k){const s=ieS();let[t,id]=k.split(':');id=ieFix(id);
 if(t==='les'){const x=IE_LES.find(x=>x.id===id),b=s.le[id];return{n:x.t,d:b?`урок техники, лучший результат ${b}%`:'урок техники, 8 упражнений',f:`ieLes('${id}')`,ok:b>=80}}
 if(t==='set'){if(id==='p1')return{n:'Speaking: вопросы о себе',d:'8 вопросов вслух',f:"closeSheet();ieSpeak('p1')",ok:!!s.done.p1};const x=IEBY[id],sk=IE_LIST.includes(x)?'L':IE_READ.includes(x)?'R':IE_S2.includes(x)?'S':'W';
  return{n:`${IESK[sk]}: ${x.y?'эссе, '+x.y.toLowerCase():x.t}`,d:s.done[id]?`сделано: ${s.done[id]}`:sk==='W'?(x.y?'40 минут, 250 слов':'20 минут, 150 слов'):sk==='S'?'карточка и обсуждение':sk==='L'?`Part ${x.part}, 10 вопросов`:'10 вопросов, 15 минут',f:`ieGo('${sk}','${id}')`,ok:!!s.done[id]}}
 if(t==='mini')return{n:`Письмо: ${IEBY[id].t.toLowerCase()}`,d:`${IEBY[id].m1} минут, от ${IEBY[id].w} слов`,f:`ieGo('W','${id}')`,ok:!!s.done[id]};
 if(t==='voc'){const n=IEW[id].filter(w=>S.srs[w.key]).length;return{n:`Слова: ${IE_VOC.find(v=>v[0]===id)[1]}`,d:`${n} из ${IEW[id].length} слов`,f:`ieWords('${id}')`,ok:n===IEW[id].length}}
 if(t==='drill')return{n:id==='par'?'Перефразирование':'Язык эссе и графиков',d:s.dl[id]?`лучший результат ${s.dl[id]}%, нужно 80%`:'10 заданий, нужно 80%',f:`ieDrill('${id}')`,ok:s.dl[id]>=80};
 if(t==='u'||t==='unit'){const u=UMAP[t==='u'?id:'u'+id];return{c:1,n:t==='u'?u.t:`Грамматика: ${u.s}`,d:t==='u'?u.s:`юнит ${u.ui+1} курса`,f:`openUnit('${u.id}')`,ok:unitDone(u)}}
 if(t==='kr')return{c:1,n:`Контрольная ${+id+1}: ${BLOCKS[id].n}`,d:'по юнитам модуля, нужно 80%',f:`openCheck(${id})`,ok:cpPass(+id)};
 if(t==='blk'){const b=BLOCKS[id],n=b.us.filter(unitDone).length,nx=b.us.find(u=>!unitDone(u));return{c:1,n:`Модуль ${+id+1}: ${b.n}`,d:`${n} из ${b.us.length} юнитов${cpPass(+id)?', контрольная сдана':' и контрольная'}`,f:nx?`openUnit('${nx.id}')`:`openCheck(${id})`,ok:!nx&&cpPass(+id)}}
 if(t==='ex'){const pl=UNITS.filter(u=>u.lvl===id).every(u=>U(u.id).placed);return{c:1,n:`Экзамен ${id}`,d:pl&&!exPass(id)?'уровень засчитан тестом':EXF[id],f:`openExam('${id}')`,ok:exPass(id)||pl}}
 if(t==='mock')return{n:'Пробный экзамен',d:'все 4 части',f:'ieMock()',ok:ieMockDone()};
 return{n:'Официальный пробник',d:'пройди на ielts.org и внеси балл сюда',f:'ieManual()',ok:s.res.some(r=>r.man)}}
const ieSts=i=>IE_PATH[i].s.map(k=>({k,...ieStep(k)}));
/* этапы A1–B1 закрываются юнитами и экзаменом, этапы IELTS — проверкой на 80% (её можно сдать и сразу, если уже умеешь) */
const iePassed=i=>IE_PATH[i].c||IE_PATH[i].end?ieSts(i).every(x=>x.ok):!!ieS().st[i];
const ieCurSt=()=>{const i=IE_PATH.findIndex((_,i)=>!iePassed(i));return i<0?IE_PATH.length:i};
function ieNow(){const i=ieCurSt();if(i>=IE_PATH.length)return null;const L=ieSts(i),x=L.find(x=>!x.ok&&(IE_PATH[i].c||!x.c))||L.find(x=>!x.ok);return x?{...x,i}:{k:null,i}}
const ieStepsHTML=i=>ieSts(i).map(x=>`<button class="li" onclick="${x.f}"><div><b>${esc(x.n)}</b><small>${esc(x.d)}</small></div><span class="chk ${x.ok?'on':''}">${x.ok?'✓':''}</span></button>`).join('');
function ieChkBtn(i){if(IE_PATH[i].c||IE_PATH[i].end||iePassed(i))return'';const all=ieSts(i).every(x=>x.ok);return`<button class="btn ${all?'':'g'}" style="margin-top:10px" onclick="ieChk(${i})">${all?'Проверка этапа: закончить этап':'Уже умею: сдать проверку этапа'}</button>`}
function iePathHTML(){const c=ieCurSt(),al=IE_PATH.flatMap((_,i)=>ieSts(i)),dn=al.filter(x=>x.ok).length,pl=UNITS.some(u=>U(u.id).placed);
 return`<div class="sec">Путь с нуля до IELTS: ${dn} из ${al.length} шагов</div><div class="meter" style="margin:0 2px 12px"><i style="width:${dn/al.length*100}%;background:var(--A2)"></i></div>${pl?`<div class="card" style="margin-bottom:12px"><p style="margin:0 0 10px;font-size:15px">Галочки на первых этапах поставил тест на уровень. Можно снять их и пройти всё самому.</p><button class="btn" onclick="ieZero()">Начать с самого начала</button></div>`:''}<div class="toc path">${IE_PATH.map((p,i)=>{const L=ieSts(i),n=L.filter(x=>x.ok).length;
  return`<button class="unit ${i===c?'cur':''}" onclick="ieStage(${i})"><span class="n">${i+1}</span><span class="b"><b>${p.n}</b><small>${p.d}</small></span><span class="st ${iePassed(i)?'ok':''}">${iePassed(i)?'✓':n+'/'+L.length}</span></button>${i===c?`<div class="stp">${ieStepsHTML(i)}${ieChkBtn(i)}</div>`:''}`}).join('')}</div>`}
function ieStage(i){const c=ieCurSt(),p=IE_PATH[i];openSheet(`<small>Этап ${i+1} из ${IE_PATH.length}</small><h2 style="margin:4px 0 6px">${p.n}</h2><p class="mut" style="font-size:15px;margin-top:0">${p.d}</p>${ieStepsHTML(i)}${ieChkBtn(i)}${IE_PATH[i].c&&i<c&&UNITS.some(u=>U(u.id).placed)?'<button class="btn" style="margin-top:12px" onclick="ieZero()">Снять галочки и начать с юнита 1</button>':''}`)}
function ieZero(){if(!confirm('Начать курс с юнита 1? Юниты, которые засчитал тест, станут непройденными. То, что ты прошёл сам, XP, серия и баллы IELTS останутся.'))return;closeSheet();unplace();S.placed=0;if(S.ie)S.ie.pl=null;save();render();$('#view').scrollTop=0;toast('Путь начинается с юнита 1')}
/* урок техники */
function ieLes(id){const x=IE_LES.find(x=>x.id===id),b=ieS().le[id];openSheet(`<small>Урок техники${b?`, лучший результат ${b}%`:''}</small><h2 style="margin:4px 0 12px">${esc(x.t)}</h2><div class="theory">${x.th}</div><button class="btn" style="margin-top:14px" onclick="startLesson({q:ieLesQ('${id}'),review:1,iel:'${id}',hd:'Урок пройден'})">К упражнениям</button>`)}
const IETF=['TRUE','FALSE','NOT GIVEN'];
function ieLesQ(id){const X=IE_LES.find(x=>x.id===id),ws=X.q.filter(q=>q[0]==='o').flatMap(q=>q[2].replace(/[.,]/g,'').split(' '));return X.q.map(q=>{const[t,ti,tx,a]=q,e={key:null,kind:'Дрилл: '+IESK[X.sk]};
 if(t==='o'){const tk=tx.split(' '),lo=tk.map(w=>w.toLowerCase().replace(/[.,]/g,''));return{...e,k:'order',title:'Собери предложение',big:ti,tiles:shuf([...tk,...shuf([...new Set(ws)].filter(w=>!lo.includes(w.toLowerCase()))).slice(0,2)]),ans:tx,sayAfter:tx}}
 if(t==='t')return{...e,k:'type',title:ti,listen:tx,ans:a,why:q[4]};if(t==='w')return{...e,k:'type',title:ti,sent:tx,ans:a,why:q[4]};
 const o={...e,k:'choice',title:ti,ans:a,opts:IETF.includes(a)?IETF:shuf([a,...q[4].split('|')]),why:q[5]};return t==='l'?{...o,listen:tx}:{...o,sent:tx}})}
function ieChk(i){const q=IE_PATH[i].s.filter(k=>k.startsWith('les:')).map(k=>shuf(ieLesQ(ieFix(k.slice(4))))),out=[];for(let j=0;out.length<12;j++)q.forEach(a=>{if(a[j]&&out.length<12)out.push(a[j])});closeSheet();startLesson({q:shuf(out),test:1,chk:i,hd:`Проверка этапа ${i+1}`})}

/* ===== лист части: советы, статистика по типам, задания ===== */
const IETY={tf:'True / False / Not Given',gap:'Пропуски',mc:'Выбор варианта',para:'Найди абзац',head:'Заголовки'};
function ieSheet(sk){const s=ieS(),b=ieBand(sk),tp=IE_TIPS[sk],row=(x,sub,id)=>`<button class="li" onclick="ieGo('${sk}','${id}')"><div><b>${esc(x)}</b><small>${esc(sub)}</small></div><span class="${s.done[id]?'st ok':'st'}">${s.done[id]?esc(s.done[id]):''}</span></button>`;
 const ty=Object.entries(s.ty).filter(([k,v])=>k[0]===sk&&v[1]>=3).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]);let h='';
 if(sk==='L')h=IE_LIST.map(x=>row(x.t,`Part ${x.part}, ${x.d}${x.mock?', входит в пробный':''}`,x.id)).join('');
 if(sk==='R')h=IE_READ.map(x=>row(x.t,`10 вопросов, 15 минут${x.mock?', входит в пробный':''}`,x.id)).join('');
 if(sk==='W')h=`<div class="sec">Task 2: эссе, 40 минут</div>${IE_W2.map(x=>row(x.q.length>72?x.q.slice(0,70)+'…':x.q,x.y+(x.m?', есть образец':''),x.id)).join('')}<div class="sec">Task 1 Academic: графики, 20 минут</div>${IE_W1.map(x=>row(x.t,x.m?'есть образец':'20 минут',x.id)).join('')}<div class="sec">Task 1 General: письма, 20 минут</div>${IE_WG.map(x=>row(x.t,x.m?'есть образец':'20 минут',x.id)).join('')}`;
 if(sk==='S')h=`<button class="btn g" style="margin-bottom:10px" onclick="closeSheet();ieSpeak('p1')">Part 1: вопросы о себе</button><div class="sec">Part 2 и 3: карточка и обсуждение</div>${IE_S2.map(x=>row(x.t,x.m?'есть образец ответа':'2 минуты речи и 4 вопроса',x.id)).join('')}`;
 openSheet(`<h2>${IESK[sk]}${b?`: ${ieF(b.b)}`:''}</h2>${b&&b.n<20?'<p class="mut" style="font-size:14px;margin-top:0">Оценка грубая: сделай ещё хотя бы одно задание.</p>':''}
 <details class="ctx rule" ${ieN(sk)?'':'open'}><summary>Как устроена эта часть и что делать</summary><ul class="tipl">${tp[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>
 ${ty.length?`<div class="sec">По типам заданий, слабые сверху</div><div class="secs">${ty.map(([k,v])=>`<div><span>${IETY[k.slice(2)]}</span><b>${Math.round(v[0]/v[1]*100)}%</b></div>`).join('')}</div>`:''}<div style="margin-top:14px">${h}</div>`)}

/* ===== окно задания с таймером ===== */
let IX=null;
function ieOpen(o){closeSheet();stopAll();IX=o;$('#ixh').textContent=o.t;$('#ix').classList.remove('hidden');clearInterval(ieOpen.tm);
 IX.t0=Date.now();const tick=()=>{if(!IX||!IX.min){$('#ixt').textContent='';return}const l=Math.round(IX.min*60-(Date.now()-IX.t0)/1e3),a=Math.abs(l);
  $('#ixt').textContent=`${l<0?'+':''}${Math.floor(a/60)}:${String(a%60).padStart(2,'0')}`;$('#ixt').className=l<0?'late':'';if(l<0&&!IX.late){IX.late=1;toast('Время вышло. На экзамене здесь был бы конец')}};
 tick();ieOpen.tm=setInterval(tick,1000)}
function ieBody(panes,nav,foot){$('#ixb').innerHTML=panes.map((p,i)=>`<div id="ixp${i}">${p}</div>`).join('');$('#ixn').innerHTML=nav||'';$('#ixf').innerHTML=foot||''}
function ieClose(){stopAll();vdOff();ieMic(0);if(ieRep.url){URL.revokeObjectURL(ieRep.url);ieRep.url=null}clearInterval(ieOpen.tm);IX=null;$('#ix').classList.add('hidden');render()}
document.getElementById('ixx').onclick=()=>{if(!IX||IX.fin||confirm(IX.kind==='W'?'Выйти? Черновик сохранится.':'Выйти? Ответы этого задания не сохранятся.'))ieClose()};

/* ===== Reading и Listening ===== */
const IEBY=Object.fromEntries([...IE_READ,...IE_LIST,...IE_W1,...IE_WG,...IE_W2,...IE_S2,...IE_WM].map(x=>[x.id,x]));
const IEROM=['i','ii','iii','iv','v','vi','vii','viii'];
const IEINS={tf:'<b>TRUE</b>, если утверждение совпадает с текстом, <b>FALSE</b>, если противоречит, <b>NOT GIVEN</b>, если об этом не сказано.',gap:'Впиши <b>одно слово или число</b>.',mc:'Выбери верный вариант.',para:'В каком абзаце это есть? Буква может повторяться.'};
function ieTest(sk,ids,mock){const sets=ids.map(i=>IEBY[i]);ieOpen({kind:sk,t:mock?`Пробный ${IESK[sk]}`:sets[0].t,min:sk==='R'?(mock?55:15):0,sets,mock,a:sets.map(()=>[]),c:0,pl:sets.map(()=>0)});ieTestShow(0)}
function ieTestShow(c,pane){stopAll();IX.c=c;const s=IX.sets[c],R=IX.kind==='R',off=IX.sets.slice(0,c).reduce((a,x)=>a+x.q.length,0),A=IX.a[c];let pt='',qh='';
 s.q.forEach((q,i)=>{const n=off+i+1,v=A[i];
  if(q[0]!==pt){pt=q[0];qh+=`<div class="ins">${pt==='head'?`Подбери заголовок к каждому абзацу. Два лишних.<ol>${s.h.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:IEINS[pt]}</div>`}
  const qt=t=>`<div class="qt"><b>${n}</b><span>${t}</span></div>`,bt=(x,l)=>`<button class="opt ${v===x?'sel':''}" data-q="${i}" data-v="${x}">${esc(l)}</button>`;
  qh+='<div class="iq">'+(q[0]==='gap'?qt(esc(q[1]).replace('___',`<input data-q="${i}" value="${esc(v||'')}" aria-label="Ответ ${n}" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false">`))
   :q[0]==='tf'?qt(esc(q[1]))+`<div class="tf3">${['TRUE','FALSE','NOT GIVEN'].map(x=>bt(x,x)).join('')}</div>`
   :q[0]==='mc'?qt(esc(q[1]))+`<div class="opts">${q[2].map((x,j)=>bt(String(j),x)).join('')}</div>`
   :qt(q[0]==='head'?`Абзац ${q[1]}`:esc(q[1]))+`<select data-q="${i}" aria-label="Ответ ${n}"><option value="">выбери</option>${(q[0]==='head'?s.h.map((x,j)=>[String(j),IEROM[j]+'. '+x]):s.p.map((_,j)=>{const l='ABCDEFG'[j];return[l,'Абзац '+l]})).map(([x,l])=>`<option value="${x}" ${v===x?'selected':''}>${esc(l)}</option>`).join('')}</select>`)+'</div>'});
 const multi=IX.sets.length>1?`<div class="seg">${IX.sets.map((x,i)=>`<button class="${i===c?'on':''}" onclick="ieTestShow(${i})">${R?'Текст':'Part'} ${i+1}</button>`).join('')}</div>`:'';
 const last=c===IX.sets.length-1,foot=last?`<button class="btn" onclick="ieEnd()">Завершить</button>`:`<button class="btn g" onclick="ieTestShow(${c+1})">К ${R?'тексту':'части'} ${c+2}</button>`;
 if(R)ieBody([ieText(s),qh],multi+`<div class="seg pane"><button onclick="iePane(0)">Текст</button><button onclick="iePane(1)">Вопросы</button></div>`,foot);
 else ieBody([`<h2>${esc(s.t)}</h2><p class="mut" style="margin:0 0 12px;font-size:15px">Part ${s.part}, ${esc(s.d)}. ${IX.mock?'Запись прозвучит один раз.':'На экзамене запись звучит один раз, здесь можно повторить.'} Сначала прочитай вопросы.</p><div class="player"><button class="play" id="ipl" aria-label="Слушать" onclick="iePlay()">▶</button><div class="pi"><b id="ipt">${IX.mock&&IX.pl[c]?'Запись уже прозвучала':'Слушать запись'}</b><div class="pb"><i id="ipb"></i></div></div></div>`+qh],multi,foot);
 if(R)iePane(pane||0);else $('#ipl').disabled=!!(IX.mock&&IX.pl[c]);
 $('#ixb').oninput=e=>{const t=e.target;if(t.dataset.q!==undefined)IX.a[IX.c][+t.dataset.q]=t.value};
 $('#ixb').onclick=e=>{const b=e.target.closest('.opt[data-q]');if(!b)return;IX.a[IX.c][+b.dataset.q]=b.dataset.v;b.parentNode.querySelectorAll('.opt').forEach(x=>x.classList.toggle('sel',x===b))}}
const ieText=s=>`<h2>${esc(s.t)}</h2><div class="psgx">${s.p.map((p,i)=>`<p><b>${'ABCDEFG'[i]}</b><span>${esc(p)}</span></p>`).join('')}</div>`;
function iePane(i){[0,1].forEach(j=>{$('#ixp'+j).classList.toggle('off',j!==i)});document.querySelectorAll('#ixn .pane button').forEach((b,j)=>b.classList.toggle('on',j===i))}
/* озвучка разными голосами: у каждой роли свой голос, если в телефоне есть подходящий; иначе меняем высоту */
const IEF=/Samantha|Kate|Serena|Karen|Martha|Moira|Ava|Zoe|Allison|Tessa|Susan|Hazel|Zira|Jenny|Aria|Sonia|Libby|Female/i,IEM=/Daniel|Arthur|Oliver|Alex|Evan|Nathan|Aaron|Gordon|Tom|David|George|Mark|Guy|Ryan|\bMale/i;
function ieVoice(r){let vs=[];try{vs=speechSynthesis.getVoices().filter(v=>/^en[-_](GB|US|AU|IE|ZA)/i.test(v.lang))}catch(e){}
 const g=vs.filter(v=>(r[0]==='f'?IEF:IEM).test(v.name)&&!(r[0]==='m'&&/female/i.test(v.name))).sort((a,b)=>/premium|enhanced|GB/i.test(b.name+b.voiceURI+b.lang)-/premium|enhanced|GB/i.test(a.name+a.voiceURI+a.lang));
 const v=g[r[1]?1:0]||g[0]||VOICE;return{v,p:g.length?(r[1]&&!g[1]?.85:1):r[0]==='m'?.75:1.1}}
function iePlay(){const c=IX.c,s=IX.sets[c];if(IX.mock){if(IX.pl[c])return;IX.pl[c]=1;$('#ipl').disabled=true}
 const seg=s.s.flatMap(([r,t])=>(t.match(/[^.!?]+(?:[.!?]+|$)/g)||[t]).map(x=>[r,x.trim()])).filter(x=>x[1]);stopAll();const tok=PT,vc={};$('#ipt').textContent='Идёт запись';$('#ipl').textContent=IX.mock?'▶':'↻';
 const run=i=>{if(tok!==PT||!$('#ipb'))return;$('#ipb').style.width=i/seg.length*100+'%';if(i>=seg.length){$('#ipt').textContent=IX.mock?'Запись закончилась, проверь ответы':'Запись закончилась';return}
  const[r,x]=seg[i],q=vc[r]||(vc[r]=ieVoice(r)),u=new SpeechSynthesisUtterance(x);if(q.v){u.voice=q.v;u.lang=q.v.lang}else u.lang='en-GB';u.pitch=q.p;u.rate=.95*(S.rate||1);
  let gone=false;const nx=()=>{if(gone)return;gone=true;setTimeout(()=>run(i+1),seg[i+1]&&seg[i+1][0]!==r?450:200)};u.onend=nx;u.onerror=nx;IX.u=u;speechSynthesis.speak(u)};run(0)}
const ieNm=s=>String(s??'').toLowerCase().replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,' ').trim();
const ieOk=(q,v)=>v!==undefined&&v!==''&&(q[0]==='gap'?q[2].split('|').some(a=>ieNm(a)===ieNm(v)):String(q[0]==='mc'?q[3]:q[2])===v);
function ieEnd(){const tot=IX.sets.reduce((a,s)=>a+s.q.length,0),got=IX.a.flat().filter(x=>x!==undefined&&x!=='').length;
 if(got<tot&&!confirm(`Без ответа: ${tot-got}. За ошибки не штрафуют, лучше ответить наугад. Завершить?`))return;stopAll();
 const s=ieS(),sk=IX.kind;let ok=0,h='';
 IX.sets.forEach((x,c)=>{let o=0,r='';x.q.forEach((q,i)=>{const v=IX.a[c][i],g=ieOk(q,v),k=sk+':'+q[0],y=s.ty[k]||(s.ty[k]=[0,0]);y[1]++;if(g){o++;y[0]++}
   const sh=z=>z===undefined||z===''?'нет ответа':q[0]==='mc'?q[2][+z]:q[0]==='head'?x.h[+z]:z,an=q[0]==='mc'?q[2][q[3]]:q[0]==='head'?x.h[q[2]]:q[2].split('|')[0];
   r+=`<div class="rv"><div class="en">${esc(q[0]==='head'?'Абзац '+q[1]:q[1].replace('___','…'))}</div><div class="r ${g?'ok':'bad'}">${g?'Верно: '+esc(an):`${esc(sh(v))} → ${esc(an)}`}</div><div class="mut">${esc(q[q.length-1])}</div></div>`});
  ieRec({s:sk,id:x.id,t:x.t,ok:o,n:x.q.length,...(s.done[x.id]?{rep:1}:{})});s.done[x.id]=o+'/'+x.q.length;ok+=o;
  h+=`<details class="rvs" ${IX.sets.length===1?'open':''}><summary>${esc(x.t)}: ${o} из ${x.q.length}</summary>${r}<details class="ctx"><summary>${sk==='R'?'Текст':'Расшифровка записи'}</summary>${sk==='R'?ieText(x):`<div class="psgx" style="margin-top:10px">${x.s.map(l=>`<p data-say="${esc(l[1])}"><span>${esc(l[1])}</span></p>`).join('')}</div><small>Нажми на реплику, чтобы услышать её ещё раз.</small>`}</details></details>`});
 const b=ieRaw(sk,Math.round(ok/tot*40));if(IX.mock)s.mk[sk]=b;ieMark('s');addXP(ok);sfx('win');save();
 const weak=Object.entries(s.ty).filter(([k,v])=>k[0]===sk&&v[1]>=5&&v[0]/v[1]<.6).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1])[0];
 ieFin(`<div class="bigb">${ieF(b)}</div><p style="margin:8px 0 4px"><b>${ok} из ${tot}</b>, +${ok} XP</p><p class="mut" style="margin:0 0 6px;font-size:14px">${tot<40?'Балл приблизительный: на экзамене 40 вопросов.':'Балл приблизительный: тексты здесь короче, чем на экзамене.'}${weak?` Слабее всего идёт тип «${IETY[weak[0].slice(2)]}».`:''}</p>${h}`)}
function ieFin(h){IX.fin=1;IX.min=0;$('#ixt').textContent='';ieBody([h],'','<button class="btn" onclick="ieClose()">Готово</button>')}

/* ===== Writing ===== */
function ieTask(id){const x=IEBY[id],k=id[0]==='e'?2:1;if(x.c)return{...x,mini:1};return{...x,k,w:k===2?250:150,m1:k===2?40:20,q:x.q+(x.ch?' Summarise the information by selecting and reporting the main features, and make comparisons where relevant.':k===2?' Give reasons for your answer and include any relevant examples.':'')}}
function ieWrite(ids,mock){const ts=ids.map(ieTask);ieOpen({kind:'W',t:mock?'Пробный Writing':`Writing Task ${ts[0].k}`,min:ts.reduce((a,x)=>a+x.m1,0),ts,mock,c:0});ieWriteShow(0)}
const ieWc=t=>(t.trim().match(/[A-Za-z0-9][A-Za-z0-9'’.,%£$-]*/g)||[]).length;
function ieWriteShow(c){IX.c=c;const x=IX.ts[c],d=ieS().dr[x.id]||'';
 ieBody([`<div class="task">${esc(x.q)}</div>${x.ch?ieChart(x.ch):''}${x.p&&!IX.mock?`<details class="ctx"><summary>Идеи для плана</summary><p style="margin:8px 0 0;font-size:15px">${esc(x.p)}</p></details>`:''}
 <textarea class="ieta" id="wta" aria-label="Твой текст" placeholder="Пиши здесь. Абзацы отделяй пустой строкой.">${esc(d)}</textarea><div class="wc"><span>Минимум ${x.w} слов</span><b id="wcn"></b></div>`],
 IX.ts.length>1?`<div class="seg">${IX.ts.map((t,i)=>`<button class="${i===c?'on':''}" onclick="ieWriteShow(${i})">Task ${t.k}</button>`).join('')}</div>`:'','<button class="btn" onclick="ieWriteEnd()">Сдать работу</button>');
 const up=()=>{const n=ieWc($('#wta').value);$('#wcn').textContent=n+' слов';$('#wcn').className=n>=x.w?'ok':''};up();$('#wta').oninput=()=>{ieS().dr[x.id]=$('#wta').value;save();up()}}
const IELNK=['however','therefore','furthermore','moreover','in addition','whereas','although','despite','for example','for instance','as a result','on the other hand','in contrast','by contrast','in conclusion','overall','firstly','secondly','finally','while','because','since','consequently','nevertheless'];
const IESTOP=new Set('about after again also because been before being between could does doing during each from have having here into just like many more most much only other over same should some such than that their them then there these they this those through very what when where which while will with would your people'.split(' '));
function ieStat(t,w){const n=ieWc(t),lo=t.toLowerCase(),ps=t.split(/\n\s*\n|\n/).filter(x=>x.trim()).length,ss=(t.match(/[.!?]+(\s|$)/g)||[1]).length,lk=IELNK.filter(x=>new RegExp('\\b'+x+'\\b').test(lo)),f={};
 (lo.match(/[a-z]{4,}/g)||[]).forEach(x=>{if(!IESTOP.has(x))f[x]=(f[x]||0)+1});const rp=Object.entries(f).filter(x=>x[1]>=5).sort((a,b)=>b[1]-a[1]).slice(0,4),av=Math.round(n/ss);
 return{n,ps,lk,rp,av,bad:[n<w?`Не хватает ${w-n} слов, за это снижают балл.`:'',ps<(w>200?4:3)?`Абзацев ${ps}. ${w>200?'Нужно 4–5: вступление, 2–3 основных, вывод.':'Раздели текст хотя бы на 3–4.'}`:'',lk.length<4?'Мало связок: попробуй however, as a result, whereas.':'',rp.length?`Часто повторяешь: ${rp.map(x=>`${x[0]} (${x[1]})`).join(', ')}. Найди синонимы.`:'',av>28?'Предложения очень длинные, часть лучше разбить.':av<10?'Предложения короткие: соединяй мысли через because, which, although.':''].filter(Boolean)}}
function ieWriteEnd(){const s=ieS(),tx=IX.ts.map(x=>s.dr[x.id]||'');const mi=IX.ts[0].mini,lo=mi?Math.round(IX.ts[0].w*.6):30;if(tx.some(t=>ieWc(t)<lo)){toast(`${IX.ts.length>1?'В каждом задании нужно':'Напиши'} хотя бы ${lo} слов`);return}
 IX.tx=tx;if(mi){const x=IX.ts[0],n=ieWc(tx[0]);if(!s.done[x.id])addXP(10);s.done[x.id]='✓';save();sfx('win');
  ieFin(`<h2>${esc(x.t)}</h2><p>${n} слов${n<x.w?`, лучше хотя бы ${x.w}`:''}. Шаг засчитан.</p><div class="sec">Проверь себя</div><ul class="tipl">${x.c.map(c=>`<li>${esc(c)}</li>`).join('')}</ul><div class="mdl">${esc(tx[0])}</div><div id="wlt0"></div><details class="ctx rule"><summary>Образец</summary><div class="mdl">${esc(x.m)}</div></details><button class="btn g" style="margin-top:14px" onclick="ieAI(0)">Скопировать запрос для ИИ-экзаменатора</button><button class="btn g" onclick="ieWriteAgain()">Исправить и сдать ещё раз</button>`);ltShow($('#wlt0'),tx[0],false);return}
 ieFin(IX.ts.map((x,i)=>{const r=ieStat(tx[i],x.w);return`<h2>Task ${x.k}</h2><div class="secs"><div><span>Слов</span><b>${r.n}</b></div><div><span>Абзацев</span><b>${r.ps}</b></div><div><span>Слов в предложении</span><b>${r.av}</b></div><div><span>Связок</span><b>${r.lk.length}</b></div></div>
  ${r.bad.length?`<ul class="tipl">${r.bad.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`:''}<div id="wlt${i}"></div>${x.m?`<details class="ctx rule"><summary>Образец ответа</summary><div class="mdl">${esc(x.m)}</div></details>`:''}
  <button class="btn g" style="margin:14px 0" onclick="ieAI(${i})">Скопировать запрос для ИИ-экзаменатора</button>`}).join('')+ieCritHTML('W',IX.ts.length)+`<button class="btn g" style="margin-top:14px" onclick="ieWriteAgain()">Продолжить писать</button>`);
 tx.forEach((t,i)=>ltShow($('#wlt'+i),t,false))}
function ieWriteAgain(){IX.fin=0;ieWriteShow(0)}
async function ieCopy(t){try{await navigator.clipboard.writeText(t);toast('Скопировано. Вставь в Claude или ChatGPT')}catch(e){openSheet(`<h2>Запрос</h2><p class="mut">Выдели и скопируй:</p><textarea rows="10" style="font-size:13px" readonly onclick="this.select()">${esc(t)}</textarea>`);$('#sheet').style.zIndex=40}}
function ieAI(i){const x=IX.ts[i],c=x.ch;ieCopy(x.mini?`You are an experienced IELTS teacher. I am practising one part of IELTS Writing Task ${x.k}. Do not give a band for the whole essay. Say if this part does its job, list my mistakes with corrections and reasons, and show an improved version that keeps my ideas. Explain in Russian, keep examples in English.\n\nTASK:\n${x.q}\n\nMY ANSWER:\n${IX.tx[i]}`:`You are a strict, experienced IELTS examiner. Assess my IELTS Writing Task ${x.k} answer. Give a band (half bands allowed) for each of the four official criteria: ${x.k===2?'Task Response':'Task Achievement'}, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy. Justify each band with quotes from my text. Then list my mistakes as a table (mistake, correction, why) and give three changes that would raise my band most. Do not inflate the score. Explain in Russian, keep examples in English.\n\nTASK:\n${x.q}${c?`\nData (${c.u}): ${c.s.map(([n,v])=>`${n}: ${c.x.map((a,j)=>a+' = '+v[j]).join(', ')}`).join('; ')}`:''}\n\nMY ANSWER (${ieWc(IX.tx[i])} words):\n${IX.tx[i]}`)}
/* самооценка по четырём критериям: 4, 5, 6, 7 и 8+ описаны, половинки — между ними */
function ieCritHTML(sk,n){return`<div class="card" style="margin-top:18px"><b>Оценка по критериям</b><p class="mut" style="font-size:14px;margin:6px 0 0">Телефон сам балл за ${sk==='W'?'письмо':'речь'} поставить не может. Отправь ответ ИИ по кнопке выше и внеси его баллы или оцени себя по описаниям.</p>
 ${[...Array(n)].map((_,t)=>`<div class="crit">${n>1?`<div class="sec">Task ${IX.ts[t].k}</div>`:''}${IE_CRIT[sk].map((c,i)=>`<label>${c[0]}<select data-c="${t}">${'<option value="">не выбрано</option>'+[4,4.5,5,5.5,6,6.5,7,7.5,8,8.5,9].map(b=>`<option value="${b}">${b.toFixed(1)}${b%1?'':b<9?' — '+c[1][b-4]:''}</option>`).join('')}</select></label>`).join('')}</div>`).join('')}<button class="btn" style="margin-top:16px" onclick="ieCritSave()">Сохранить балл</button></div>`}
function ieCritSave(){const sk=IX.kind,n=sk==='W'?IX.ts.length:1,bs=[];for(let t=0;t<n;t++){const v=[...document.querySelectorAll(`[data-c="${t}"]`)].map(x=>+x.value);if(v.some(x=>!x)){toast('Выбери балл по каждому критерию');return}bs.push(v.reduce((a,b)=>a+b,0)/4)}
 const b=ieR5(n>1?(bs[0]+bs[1]*2)/3:bs[0]),s=ieS(),ids=sk==='W'?IX.ts.map(x=>x.id):[IX.id];ieRec({s:sk,id:ids[0],t:IX.mock?'пробный экзамен':IX.rt||IX.t,b});ids.forEach((i,j)=>{s.done[i]=ieF(ieR5(bs[j]))});if(sk==='W')ids.forEach(i=>delete s.dr[i]);if(IX.mock)s.mk[sk]=b;ieMark('s');addXP(30);sfx('win');toast(`${IESK[sk]}: ${ieF(b)}, +30 XP`);ieClose()}
function ieChart(c){const col=['var(--A2)','var(--B1)','var(--A1)'];if(c.y==='table')return`<div class="chx"><table><tr><th></th>${c.x.map(x=>`<th>${x}</th>`).join('')}</tr>${c.s.map(([n,v])=>`<tr><td>${n}</td>${v.map(a=>`<td>${a}%</td>`).join('')}</tr>`).join('')}</table></div>`;
 const W=340,H=210,l=30,b=24,t=14,mx=Math.ceil(Math.max(...c.s.flatMap(x=>x[1]))/20)*20,y=v=>t+(H-t-b)*(1-v/mx),sw=(W-l-6)/c.x.length;let g='';
 for(let v=0;v<=mx;v+=20)g+=`<line x1="${l}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${l-5}" y="${y(v)+4}" text-anchor="end" font-size="11" fill="var(--mut)">${v}</text>`;
 c.x.forEach((x,i)=>g+=`<text x="${l+sw*(i+.5)}" y="${H-6}" text-anchor="middle" font-size="11" fill="var(--mut)">${x}</text>`);
 c.s.forEach(([n,v],k)=>{if(c.y==='bar'){const w=Math.min(26,sw*.8/c.s.length);v.forEach((a,i)=>{const x=l+sw*(i+.5)+(k-c.s.length/2)*(w+2);g+=`<rect x="${x}" y="${y(a)}" width="${w}" height="${y(0)-y(a)}" fill="${col[k]}"/><text x="${x+w/2}" y="${y(a)-3}" text-anchor="middle" font-size="10" fill="var(--tx)">${a}</text>`})}
  else{g+=`<polyline fill="none" stroke="${col[k]}" stroke-width="2.5" points="${v.map((a,i)=>`${l+sw*(i+.5)},${y(a)}`).join(' ')}"/>`;v.forEach((a,i)=>{const up=c.s.every(([,o],j)=>j===k||Math.abs(o[i]-a)>mx*.12||o[i]<=a);g+=`<circle cx="${l+sw*(i+.5)}" cy="${y(a)}" r="3" fill="${col[k]}"/><text x="${l+sw*(i+.5)}" y="${y(a)+(up?-7:15)}" text-anchor="middle" font-size="10" fill="var(--tx)">${a}</text>`})}});
 return`<div class="chx"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="График к заданию">${g}</svg><div class="lg">${c.s.map(([n],k)=>`<span><i style="background:${col[k]}"></i>${n}</span>`).join('')}<span class="mut">${c.u==='%'?'проценты':'тысячи'}</span></div></div>`}

/* ===== Speaking ===== */
function ieSpeak(id,mock){const c=id==='p1'?null:IEBY[id],st=[],tp=shuf(IE_S1);
 if(!c||mock)tp.slice(0,2).forEach(([t,q])=>q.slice(0,mock?3:4).forEach(x=>st.push({k:'q',p:`Part 1: ${t}`,q:x,sec:30})));
 if(c){st.push({k:'card',p:'Part 2',c,q:`${c.t} You should say: ${c.b.join(', ')}, ${c.e}`,sec:120});c.p3.forEach(x=>st.push({k:'q',p:'Part 3',q:x,sec:60}))}
 ieOpen({kind:'S',t:mock?'Пробный Speaking':'Speaking',id,rt:c?c.t:'Part 1',st,mock,i:0,an:st.map(()=>({t:'',s:0}))});ieSpeakShow()}
function ieSpeakShow(){const x=IX.st[IX.i],last=IX.i===IX.st.length-1,A=IX.an[IX.i],mic=canMic();clearInterval(ieMic.ck);
 ieBody([`<div class="kind">${x.p}, ${IX.i+1} из ${IX.st.length}</div>${x.k==='card'?`<div class="task cue" style="margin-top:8px">${esc(x.c.t)}<br>You should say:<ul>${x.c.b.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>${esc(x.c.e)}</div><p class="mut" style="font-size:15px">Минута на подготовку, потом говори до двух минут.</p><textarea id="snt" rows="3" aria-label="Заметки" placeholder="Заметки: только ключевые слова"></textarea>`
  :`<div class="prompt" style="margin-top:8px;font-size:25px"><span>${esc(x.q)}</span><button class="say" data-say="${esc(x.q)}" aria-label="Повторить вопрос">🔊</button></div><p class="mut" style="font-size:15px">${x.p==='Part 3'?'Мнение, причина, пример: 4–6 предложений.':'Ответ, причина, пример: 2–3 предложения.'}</p>`}
 <div class="clock" id="sck">${ieMs(x.k==='card'?60:x.sec)}</div><div class="mut" id="sst" style="text-align:center;font-size:14px">${x.k==='card'?'подготовка':'нажми и отвечай'}</div><button class="mic" id="smc" aria-label="Говорить">🎤</button><div id="srp"></div>
 <textarea id="stx" rows="4" aria-label="Твой ответ" placeholder="${mic?'Здесь появится распознанная речь. Можно исправить или написать ответ самому.':'Телефон не распознаёт речь. После ответа можно записать его сюда.'}">${esc(A.t)}</textarea>`],'',`<button class="btn" id="snx">${last?'Завершить':'Дальше'}</button>`);
 $('#stx').oninput=()=>{A.t=$('#stx').value;A.man=1};$('#smc').onclick=()=>ieMic.on?ieMic(0):ieMic(1);
 $('#snx').onclick=()=>{if(x.k==='card'&&!A.s&&!A.t&&!confirm('Карточка без ответа. Пропустить?'))return;ieMic(0);stopAll();if(last)ieSpeakEnd();else{IX.i++;ieSpeakShow()}};
 if(x.k==='card'){let n=60;ieMic.ck=setInterval(()=>{if(!$('#sck')||ieMic.on)return clearInterval(ieMic.ck);$('#sck').textContent=ieMs(Math.max(0,--n));if(n<=0){clearInterval(ieMic.ck);$('#sst').textContent='время говорить: нажми на микрофон'}},1000)}else speak(x.q)}
const ieMs=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
/* микрофон: распознавание речи, а если его нет — запись, которую можно прослушать */
function ieMic(on){if(!on){if(!ieMic.on)return;ieMic.on=false;clearInterval(ieMic.ck);const A=ieMic.A;if(A)A.s+=(Date.now()-ieMic.t0)/1e3;try{ieMic.r&&ieMic.r.stop()}catch(e){}try{ieMic.m&&ieMic.m.state==='recording'&&ieMic.m.stop()}catch(e){}
  if($('#smc')){$('#smc').classList.remove('rec');$('#smc').textContent='🎤';$('#sst').textContent='можно ответить ещё раз'}return}
 stopAll();clearInterval(ieMic.ck);const x=IX.st[IX.i],A=IX.an[IX.i];A.t='';A.s=0;A.man=0;$('#stx').value='';ieMic.on=true;ieMic.A=A;ieMic.t0=Date.now();ieMic.r=ieMic.m=null;$('#smc').classList.add('rec');$('#smc').textContent='■';$('#sst').textContent='говори, нажми ещё раз, когда закончишь';
 let n=x.sec;$('#sck').textContent=ieMs(n);ieMic.ck=setInterval(()=>{if(!$('#sck'))return ieMic(0);$('#sck').textContent=ieMs(Math.max(0,--n));if(n<=0){ieMic(0);$('#sst').textContent='время вышло'}},1000);
 if(canMic()){let base='';const go=()=>{const r=ieMic.r=new SR();r.lang='en-US';r.continuous=true;r.interimResults=true;let fin='';
   r.onresult=e=>{if(A.man)return;fin='';let it='';for(let i=0;i<e.results.length;i++)e.results[i].isFinal?fin+=e.results[i][0].transcript+' ':it+=e.results[i][0].transcript;A.t=(base+fin+it).replace(/\s+/g,' ').trim();if(IX&&IX.an[IX.i]===A&&$('#stx'))$('#stx').value=A.t};
   r.onerror=e=>{if(/not-allowed|service|audio/.test(e.error)){ieMic.deny=1;if($('#sst'))$('#sst').textContent='нет доступа к микрофону, ответ можно вписать'}};
   r.onend=()=>{base=A.t?A.t+' ':'';if(ieMic.on&&ieMic.A===A&&!ieMic.deny)setTimeout(()=>{if(ieMic.on&&ieMic.A===A)try{go()}catch(e){}},150)};r.start()};ieMic.deny=0;try{go()}catch(e){}}
 else if(canRec())navigator.mediaDevices.getUserMedia({audio:true}).then(s=>{if(!ieMic.on||ieMic.A!==A){s.getTracks().forEach(t=>t.stop());return}const m=ieMic.m=new MediaRecorder(s),ch=[];m.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
   m.onstop=()=>{s.getTracks().forEach(t=>t.stop());if(!$('#srp'))return;if(ieRep.url)URL.revokeObjectURL(ieRep.url);ieRep.url=URL.createObjectURL(new Blob(ch,{type:m.mimeType||'audio/mp4'}));$('#srp').innerHTML='<button class="btn g" style="margin:0 0 12px" onclick="ieRep()">▶ Послушать себя</button>'};m.start()}).catch(()=>{if($('#sst'))$('#sst').textContent='нет доступа к микрофону'})}
function ieRep(){stopAll();if(ieRep.url)new Audio(ieRep.url).play().catch(()=>{})}
function ieSpeakEnd(){const al=IX.an.map(a=>a.t).filter(Boolean).join('. '),w=ieWc(al),tm=IX.an.filter(a=>a.t&&a.s&&!a.man),sec=tm.reduce((a,x)=>a+x.s,0),wpm=sec>=10?Math.round(tm.reduce((a,x)=>a+ieWc(x.t),0)/sec*60):0,ci=IX.st.findIndex(x=>x.k==='card'),cs=ci>=0?IX.an[ci].s:0,tip=[];
 if(wpm&&wpm<90)tip.push(`Темп ${wpm} слов в минуту, это медленно. Спокойная свободная речь — около 110–150.`);if(ci>=0&&cs&&cs<90)tip.push(`На карточке ты говорил ${Math.round(cs)} секунд. Тяни к двум минутам: добавь пример и чувства.`);
 if(w>40&&!/\b(because|although|however|for example|which|while)\b/i.test(al))tip.push('Нет сложных предложений. Добавляй because, which, although, for example.');
 ieFin(`<h2>Твои ответы</h2><div class="secs"><div><span>Сказано слов</span><b>${w}</b></div>${wpm?`<div><span>Слов в минуту</span><b>${wpm}</b></div>`:''}${cs?`<div><span>Карточка, секунд</span><b>${Math.round(cs)}</b></div>`:''}</div>${tip.length?`<ul class="tipl">${tip.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}<div id="slt"></div>
 ${IX.st.map((x,i)=>`<div class="rv"><b>${esc(x.k==='card'?x.c.t:x.q)}</b><div class="en" style="margin-top:4px">${IX.an[i].t?esc(IX.an[i].t):'<span class="mut">нет текста ответа</span>'}</div>${x.k==='card'&&x.c.m?`<details class="ctx rule"><summary>Образец ответа</summary><div class="mdl" data-say="${esc(x.c.m)}">${esc(x.c.m)} 🔊</div></details>`:''}</div>`).join('')}
 ${w>20?'<button class="btn g" style="margin-top:16px" onclick="ieAIS()">Скопировать запрос для ИИ-экзаменатора</button>':''}${ieCritHTML('S',1)}`);if(w>5)ltShow($('#slt'),al,true)}
function ieAIS(){ieCopy(`You are a strict, experienced IELTS Speaking examiner. Below is a transcript of my answers made by speech recognition, so punctuation is missing and some words may be misheard. Give a band (half bands allowed) for Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, and quote my words as evidence. You cannot hear my pronunciation, so do not score it. List my mistakes with corrections, show a better version of my two weakest answers, and say what would raise my band most. Do not inflate the score. Explain in Russian, keep examples in English.\n\n${IX.st.map((x,i)=>`${x.p}\nQ: ${x.q}\nA (${Math.round(IX.an[i].s)} s): ${IX.an[i].t||'(no answer)'}`).join('\n\n')}`)}

/* ===== пробный экзамен: четыре части, можно в разные дни ===== */
function ieMock(){const s=ieS(),m=s.mk,d=['L','R','W','S'].filter(k=>m[k]!=null),f={L:"ieTest('L',['l1','l2','l3','l4'],1)",R:"ieTest('R',['r3','r4','r5','r6'],1)",W:`ieWrite(['${s.type==='A'?'a4':'g4'}','e6'],1)`,S:"ieSpeak('c7',1)"},i={L:'4 записи, 40 вопросов, звучат один раз',R:'4 текста, 40 вопросов, 55 минут',W:'Task 1 и Task 2, 60 минут',S:'вопросы, карточка, обсуждение, около 12 минут'};
 openSheet(`<h2>Пробный экзамен</h2><p class="mut" style="font-size:15px;margin-top:0">Сдавай в тишине и без словаря. Части можно делать в разные дни. ${s.type==='G'?'Чтение здесь академическое, труднее, чем в General.':'Тексты здесь короче настоящих, поэтому и времени меньше.'}</p>
 ${d.length===4?`<div class="bigb">${ieF(ieAvg(d.map(k=>m[k])))}</div><p class="mut" style="margin:6px 0 14px">общий балл, цель ${ieF(s.goal)}</p>`:''}
 ${['L','R','W','S'].map(k=>`<button class="li" onclick="${f[k]}"><div><b>${IESK[k]}</b><small>${i[k]}</small></div><span class="st ok">${m[k]!=null?ieF(m[k]):''}</span></button>`).join('')}
 ${d.length?`<button class="btn g" style="margin-top:12px" onclick="ieS().mk={};save();ieMock();render()">Начать пробный заново</button>`:''}`)}

/* ===== лексика и короткие тренажёры — через обычный плеер уроков ===== */
function ieVoc(id){const v=IE_VOC.find(x=>x[0]===id);openSheet(`<h2>${v[1]}</h2><div class="wl">${IEW[id].map(w=>`<div class="wr" data-say="${esc(w.en)}"><span class="dot l${lvlOf(w.key)}"></span><div><b>${esc(w.en)}</b><small>${esc(w.ru)}</small><span class="vex">${esc(w.ex)}</span></div><span class="mut">🔊</span></div>`).join('')}</div><button class="btn" onclick="ieWords('${id}')">Учить</button>`)}
function ieWords(id){const ws=IEW[id],nw=ws.filter(w=>!S.srs[w.key]).slice(0,8),use=nw.length>=3?nw:[...nw,...shuf(ws.filter(w=>!nw.includes(w)))].slice(0,8);
 startLesson({q:[...use.filter(w=>!S.srs[w.key]).map(exNew),...shuf(use).map(w=>exFill(w)),...shuf(use).map(w=>exFill(w,1))],review:1,ie:'w'})}
function ieDrill(k){const q=shuf(k==='par'?IE_PAR:IE_LANG).slice(0,10).map(([s,a,d])=>({k:'choice',key:null,kind:k==='par'?'Перефразирование':'Язык эссе и графиков',title:k==='par'?'Где та же мысль другими словами?':'Выбери правильный вариант',sent:s,opts:shuf([a,...d.split('|')]),ans:a,sayAfter:k==='par'?a:s.replace('___',a)}));
 startLesson({q,review:1,ie:'p',drk:k})}
