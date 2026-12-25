/* «Мои слабые места» и новые виды заданий. Всё собирается из материала курса: своих текстов и записей здесь нет. */
'use strict';
/* ===== найди ошибку: в предложение юнита подставлен неверный вариант, нужно нажать на слово с ошибкой ===== */
const FIX_NO=new Set('u1|13 u3|1 u3|2 u4|2 u4|8 u5|5 u5|6 u5|7 u5|11 u5|12 a3|4 a4|10 a5|0 a5|5 a5|10 a5|13 u8|0 u8|6 u9|3 u9|4 u9|7 u9|8 a7|5 a7|7 u10|2 u10|5 u10|9 a8|5 a8|12 u13|7 b1|2 b1|5 b1|8 b1|12 b2|4 b2|11 u14|5 b3|6 b3|7 b3|13 b4|13 b7|4 b7|5 b7|9 b8|9 b8|12 b8|13 u17|0 u17|16 u18|5 u18|14 u19|8 u19|14 c3|12 c5|0 u20|5 u20|11 c6|3 c6|11 c6|13 d1|0 d1|1 d1|2 d1|9 u24|6 d2|3 d2|7 d2|12 u25|0 u25|2 u25|5 u25|6 u25|7 u25|10 d4|8 d5|1 d6|8 d6|11 e1|11 e1|13 e2|6 e2|8 e2|10 e2|13 e4|12 u31|2 u31|3 u31|8 u31|9 e5|0 e5|5 e5|7 u32|0 u32|2 u32|5 u32|9 u32|11 e6|1 e6|2 e6|10'.split(' '));   // задания, где неверный вариант тоже может быть правильным предложением
function exFix(g){if(!g.key||FIX_NO.has(g.key.slice(2)))return null;const as=g.a.split(' || '),a=as[0],P=g.q.split('___');
 if(P.length!==2||/[^A-Za-z' ]/.test(a))return null;
 const n=a.split(' ').length,d=g.d.find(x=>/^[A-Za-z' ]+$/.test(x)&&x.split(' ').length===n&&!as.includes(x));if(!d)return null;
 const mk=x=>(P[0]+x+P[1]).replace(/\s*\([^)]*\)/g,'').trim(),words=mk(d).split(' '),good=mk(a).split(' ');
 if(words.length<4||words.length!==good.length)return null;
 const bad=words.map((w,i)=>w.toLowerCase()!==good[i].toLowerCase()?i:-1).filter(i=>i>=0);if(!bad.length)return null;
 return{k:'fix',key:g.key,kind:'Найди ошибку',title:'Нажми на слово с ошибкой',words,bad,mq:words.join(' '),ans:good.join(' '),sayAfter:good.join(' '),note:good.join(' ')}}

/* ===== на слух и по ситуации: реплики из диалогов курса. «диалог.реплика:неподходящие ответы» — подобраны вручную ===== */
const DLQ=`0.1:1.3,2.2 0.3:1.1,1.7 0.5:1.5,0.3 0.7:1.1,1.5 1.1:0.5,1.5 1.3:1.7,0.5 1.5:1.3,0.1 1.7:1.3,2.2 2.2:0.3,1.5 2.4:0.1,1.1
3.1:5.3,4.3 3.3:5.3,4.1 3.7:5.1,4.1 4.1:5.3,3.3 4.3:3.5,5.3 4.5:5.1,3.3 4.7:5.1,3.1 5.1:4.3,3.3 5.3:3.3,4.1 5.5:4.1,3.5 5.7:4.1,3.5
6.1:7.1,7.5 6.3:7.3,7.1 6.5:7.1,7.5 6.7:7.3,7.5 7.1:6.3,6.7 7.3:6.5,6.1 7.5:6.1,6.7 7.7:6.3,7.3
8.1:13.3,9.1 8.3:13.1,9.5 8.5:13.3,12.3 8.7:12.3,9.1 9.1:8.7,13.3 9.3:13.1,8.1 9.5:12.1,13.5 12.1:13.3,9.5 12.3:8.7,13.1 12.5:9.1,13.3 13.1:12.1,8.7 13.3:12.3,9.1 13.5:8.3,9.3
10.1:15.5,11.1 10.3:15.1,14.3 10.5:11.1,15.3 10.7:14.1,11.3 11.1:10.3,15.5 11.3:10.3,15.3 11.5:10.3,14.3 14.1:10.3,15.5 14.3:10.1,15.3 14.5:10.5,15.5 15.1:14.3,11.1 15.3:10.3,14.1 15.5:14.1,11.3`
 .split(/\s+/).map(x=>{const[a,b]=x.split(':'),L=r=>{const[i,j]=r.split('.');return DIALOGS[i].l[j]},[i,j]=a.split('.').map(Number);return{id:a,di:i,lvl:DIALOGS[i].lvl,ru:DIALOGS[i].ru,ask:DIALOGS[i].l[j-1],ans:L(a),no:b.split(',').map(L)}});
const exHear=x=>({k:'choice',key:null,kind:'На слух',title:'Послушай и выбери ответ',listen:x.ask[1],v:'m',opts:shuf([x.ans,...x.no].map(l=>l[1])),ans:x.ans[1],heard:x.ask[1],note:x.ans[2],mq:x.ask[1]});
const exSit=x=>({k:'choice',key:null,kind:'Ситуация',title:'Что ты ответишь?',pass:`${x.ru}. Тебе говорят:`,sent:x.ask[1],opts:shuf([x.ans,...x.no].map(l=>l[1])),ans:x.ans[1],note:x.ans[2],mq:x.ask[1]});
/* в урок «Разговор»: одна реплика на слух и одна ситуация, но не из диалога этого же урока */
function lineTasks(lvl,skip){const a=shuf(DLQ.filter(x=>x.lvl===lvl&&x.di!==skip));return[exHear(a[0]),exSit(a[1])]}
/* тренажёры берут уровни, до которых ученик дошёл */
function newTrainer(kind){const op=UNITS.filter(reached),lv=new Set(op.map(u=>u.lvl)),D=DLQ.filter(x=>lv.has(x.lvl)),top=op[op.length-1].lvl;
 const near=shuf(D).sort((a,b)=>(b.lvl===top)-(a.lvl===top)).slice(0,14);
 if(kind==='hear')return shuf(near).slice(0,8).map(exHear);if(kind==='sit')return shuf(near).slice(0,8).map(exSit);
 const us=shuf(op.slice(-12)),m=Math.max(2,Math.ceil(10/us.length));return us.flatMap(u=>shuf(u.gram).map(exFix).filter(Boolean).slice(0,m).map(e=>({...e,u}))).slice(0,10)}

/* ===== слабые места =====
   S.wk[юнит]={h:последние 20 ответов по правилу юнита (1 верно, 0 ошибка), w:точность в худший момент, f:день, когда тема подтянута} */
const wkAcc=h=>{const x=h.slice(-10);return Math.round([...x].filter(c=>c==='1').length/x.length*100)};
/* тема ответа: правило юнита, а не слова и не диктант */
const wkTopic=e=>{if(e.kind==='Диктант')return null;const m=/^[go]\|(.+)\|/.exec(e.key||'');return m?m[1]:!e.key&&e.kind==='Грамматика'&&e.u?e.u.id:null};
function wkMark(e,ok){const id=wkTopic(e);if(!id||!UMAP[id])return;S.wk=S.wk||{};const r=S.wk[id]||(S.wk[id]={h:''});r.h=(r.h+(ok?1:0)).slice(-20);
 const a=wkAcc(r.h),n=r.h.length;
 if(n>=4&&a<75){r.w=r.w===undefined||r.f?a:Math.min(r.w,a);delete r.f}
 else if(r.w!==undefined&&!r.f&&n>=10&&a>=90)r.f=today();
 save()}
/* темы, где сейчас слабо: по точности, а для старых ошибок без истории — две и больше ошибок в журнале */
function wkList(){const er={};errKeys().forEach(k=>{const m=/^[go]\|(.+)\|/.exec(k);if(m)er[m[1]]=(er[m[1]]||0)+1});const W=S.wk||{};
 return UNITS.map(u=>{const r=W[u.id],n=er[u.id]||0,has=r&&r.h.length>=4;
  if(r&&r.w!==undefined&&!r.f)return{u,n,was:r.w,now:wkAcc(r.h),s:100-wkAcc(r.h)+n*4};
  return n>=2&&!(has&&wkAcc(r.h)>=90)?{u,n,s:30+n*4}:null}).filter(Boolean).sort((a,b)=>b.s-a.s)}
const wkFixed=()=>Object.keys(S.wk||{}).filter(id=>UMAP[id]&&S.wk[id].f).map(id=>({u:UMAP[id],was:S.wk[id].w,now:wkAcc(S.wk[id].h),f:S.wk[id].f})).sort((a,b)=>b.f-a.f);
/* занятие на 5 минут: до трёх самых слабых тем, 12 заданий разного вида; сначала то, где уже ошибался */
function wkSession(){const T=wkList().slice(0,3),q=[];
 T.forEach(({u},t)=>{const n=[[12],[7,5],[5,4,3]][T.length-1][t],gen=genItems(u,1).map(exGramT),er=x=>(S.err||{})[x.key]?1:0;
  const g=shuf(u.gram).sort((a,b)=>er(b)-er(a)).slice(0,n-1-gen.length),o=shuf(u.ord).sort((a,b)=>er(b)-er(a))[0];
  if(!t)q.push({k:'theory',u});
  q.push(...[...g.map((x,i)=>i%3===0?exGram(x):i%3===1&&exFix(x)||exGramT(x)),...gen,exTypeS(o)].map(e=>({...e,u})))});
 return q}
function startWeak(){startLesson({q:wkSession(),review:1,label:'weak',wt:wkList().slice(0,3).map(x=>x.u.id)})}
/* итог занятия: точность по каждой теме и что стало с ней */
function wkDone(L){S.wkd=today();save();
 return`</p><div class="secs">${L.wt.map(id=>{const r=(S.wk||{})[id];return r?`<div><span>${esc(UMAP[id].s)}</span><b>${r.f?'подтянуто':wkAcc(r.h)+'%'}</b></div>`:''}).join('')}</div><p>Тема уйдёт из списка, когда из 10 последних ответов верными будут 9.`}
const wkNames=T=>esc(T.slice(0,3).map(x=>x.u.t).join(', '));
/* строка в «Курсе» и блок в «Практике» */
const wkRow=()=>{const T=wkList();return T.length?`<button class="card rowcard" onclick="startWeak()"><span class="num">${T.length}</span><div><b>Слабые места, 5 минут</b><small>${S.wkd===today()?'сегодня уже сделано, можно ещё раз':wkNames(T)}</small></div><span class="arr">›</span></button>`:''};
const wkLine=x=>`<div class="wk"><div><b>${esc(x.u.s)}</b><small>${esc(x.u.t)}, уровень ${x.u.lvl}</small></div><span>${x.now===undefined?`ошибок: ${x.n}`:x.was<x.now?`было ${x.was}%, сейчас ${x.now}%`:`сейчас ${x.now}%`}</span>${x.now===undefined?'':`<i><u style="width:${x.now}%"></u></i>`}</div>`;
function wkCard(){const T=wkList(),F=wkFixed();
 return`<div class="card"><b>Мои слабые места</b>${T.length?`${T.slice(0,5).map(wkLine).join('')}${T.length>5?`<p class="mut" style="margin:10px 0 0;font-size:14px">И ещё тем: ${T.length-5}</p>`:''}<button class="btn" style="margin-top:14px" onclick="startWeak()">Тренировать 5 минут</button>`:`<p class="mut" style="margin:6px 0 0;font-size:15px">${F.length?'Сейчас слабых тем нет.':'Пока не нашёл. Если в какой-то теме будет много ошибок, она появится здесь.'}</p>`}
 ${F.length?`<small style="display:block;margin:16px 0 0">Подтянуто</small>${F.slice(0,5).map(wkLine).join('')}`:''}</div>`}
