// Тест на уровень: адаптивный (как компьютерные тесты Cambridge / EF SET), от A1 до C1.
// После каждого ответа уровень пересчитывается по всем ответам сразу (метод максимального правдоподобия, как в IRT),
// с поправкой на угадывание: из 4 вариантов четверть угадывается наугад, а «Не знаю» угадыванием не бывает.
// Следующий вопрос — того уровня, где сейчас оценка. Уровень освоен, если его темы знаешь примерно на 2/3.
// Грамматика берётся из юнитов курса и из списков B2 и C1 ниже, остальные задания из place_bank.js. Переводов в тесте нет.
'use strict';
// [предложение с ___, верный ответ, 'неверные|варианты']
const PL_B2=[
 ['If I ___ about the meeting, I would have come.','had known','knew|would know|have known'],
 ['He told me he ___ the film the day before.','had seen','has seen|sees|will see'],
 ['I wish I ___ more free time.','had','have|will have|am having'],
 ['The house ___ when we arrived, so we couldn’t go in.','was being painted','was painting|has painted|paints'],
 ['You ___ have told me earlier — I would have helped.','should','must|can|will'],
 ['She ___ have left already — her coat isn’t here.','must','should|would|will'],
 ['I’m not used to ___ up so early.','getting','get|got|have got'],
 ['By the time we got to the station, the train ___.','had left','left|has left|leaves'],
 ['The man ___ car was stolen called the police.','whose','who|which|whom'],
 ['I’d rather you ___ smoke in here.','didn’t','don’t|won’t|not'],
 ['It’s time we ___ home.','went','go|are going|will go'],
 ['Despite ___ tired, she finished the project.','being','she was|to be|be'],
 ['If he ___ harder, he would pass the exam.','studied','studies|will study|has studied'],
 ['We need to ___ a decision by Monday.','make','do|take on|get'],
 ['Can you ___ after my dog while I’m away?','look','see|care|watch'],
 ['The meeting was ___ off because the boss was ill.','called','set|taken|made'],
 ['I can’t ___ up with this noise any longer.','put','stand|get|keep'],
 ['She has been working here ___ she graduated.','ever since','for|during|until']];
const PL_C1=[
 ['Not only ___ late, but he also forgot the tickets.','was he','he was|he has|did he was'],
 ['Had I known about the problem, I ___ it earlier.','would have fixed','would fix|will fix|had fixed'],
 ['It is essential that he ___ informed immediately.','be','being|to be|will be'],
 ['Little ___ that his life was about to change.','did he know','he knew|he did know|knew he'],
 ['What I need right now ___ a long holiday.','is','are|it is|being'],
 ['She is said ___ a fortune on the stock market.','to have made','to make|having made|that she made'],
 ['Were the company ___ bankrupt, thousands would lose their jobs.','to go','going|goes|gone'],
 ['Only after the meeting ___ how serious the problem was.','did I realise','I realised|I did realise|realised I'],
 ['So ___ was the noise that nobody could sleep.','loud','loudly|louder|much loud'],
 ['I’d sooner you ___ the details to yourself.','kept','keep|will keep|keeping'],
 ['The new policy has ___ a lot of criticism.','come in for','come up with|come across|come round to'],
 ['His argument doesn’t ___ water.','hold','keep|carry|take'],
 ['It goes without ___ that safety comes first.','saying','telling|speaking|mentioning'],
 ['She is very ___ — she never gives up, whatever happens.','resilient','reluctant|resentful|redundant'],
 ['We have to ___ the pros and cons before deciding.','weigh up','count up|look up|take up'],
 ['The project was a success, ___ the tight budget.','notwithstanding','although|however|despite of']];
const PL_LV=['A1','A2','B1','B2','C1'],PL_N=60,PL_IDK='Не знаю',PL_M=.4;
const plSig=x=>1/(1+Math.exp(-x));
/* оценка уровня по всем ответам: θ = L значит «темы уровня L знаешь наполовину» */
function plEst(h,mu=1.5,v=2.25){const ni=h.filter(x=>x.idk).length,nw=h.filter(x=>!x.ok&&!x.idk).length,r=Math.min(.9,(ni+.5)/(ni+nw+1));let best=-1e9,bt=1.5;
 for(let t=-1.5;t<=5.5;t+=.05){let ll=-((t-mu)**2)/2/v;for(const x of h){const k=plSig(1.7*(t-x.lv)),c=x.c||.25;ll+=Math.log(x.ok?k+(1-k)*(1-r)*c:x.idk?(1-k)*r:(1-k)*(1-r)*(1-c))}if(ll>best){best=ll;bt=t}}
 return bt}
const plBand=i=>{const us=UNITS.filter(u=>u.lvl===PL_LV[i]);return{lvl:PL_LV[i],a:us[0].ui,z:us[us.length-1].ui}};
/* виды заданий: [название, доля в тесте]; e (найди правильное предложение) в итоге считается грамматикой */
const PL_T={g:['Грамматика',.32],v:['Слова в контексте',.2],l:['На слух',.15],r:['Чтение',.13],d:['Живая речь',.1],e:['Грамматика',.1]};
const PL_Q=Object.fromEntries(PL_LV.map((L,i)=>[i,Object.fromEntries(Object.entries(PLB[L]).map(([t,x])=>[t,x.split('\n').map(l=>l.split('|'))]))]));
const PL_W={g:[[],[],[],WHYX.B2.split('\n'),WHYX.C1.split('\n')]};
PL_LV.forEach((L,i)=>Object.entries(WHYB[L]).forEach(([t,x])=>(PL_W[t]=PL_W[t]||[])[i]=x.split('\n')));
/* все задания вида t уровня lv: [номер, как собрать] */
function plPool(lv,t){const mk=(id,o,ans,bad)=>({id,f:()=>({k:'choice',key:null,bd:lv,t,kind:'Тест на уровень: '+PL_T[t][0].toLowerCase(),...o,ans,opts:[...shuf([ans,...bad]),PL_IDK],c:1/(bad.length+1)})});
 if(t==='g'){const b=plBand(lv),out=[];
  for(let i=b.a;i<=b.z;i++)UNITS[i].gram.forEach(g=>{if(WHYG[g.key])out.push(mk(g.key,{why:WHYG[g.key],title:'Выбери правильный вариант',sent:g.q,pt:i},g.a.split(' || ')[0],g.d))});
  (lv===3?PL_B2:lv===4?PL_C1:[]).forEach((x,i)=>out.push(mk(lv+'g'+i,{why:PL_W.g[lv][i],title:'Выбери правильный вариант',sent:x[0]},x[1],x[2].split('|'))));return out}
 return PL_Q[lv][t].map((x,i)=>{const id=lv+t+i,why=PL_W[t][lv][i];
  if(t==='v')return mk(id,{why,title:'Какое слово подходит?',sent:x[0]},x[1],x.slice(2));
  if(t==='d')return mk(id,{why,title:'Что ответить?',sent:'— '+x[0]},x[1],x.slice(2));
  if(t==='e')return mk(id,{why,title:'Какое предложение правильное?',mq:'Правильное предложение'},x[0],x.slice(1));
  if(t==='l')return mk(id,{title:x[1],listen:x[0],mq:x[1],why,heard:x[0]},x[2],x.slice(3));
  return mk(id,{why,title:x[1],sent:x[0],rd:1,mq:x[1]},x[2],x.slice(3))})}
/* следующее задание: вид, которого пока не хватает, уровень рядом с текущей оценкой, тема, которой ещё не было */
function plItem(lv,P){const n=P.hist.length+1,cnt={};P.hist.forEach(x=>cnt[x.t]=(cnt[x.t]||0)+1);
 const ts=Object.keys(PL_T).map(t=>[t,PL_T[t][1]*n-(cnt[t]||0)+Math.random()*.5]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),seen=new Set(S.plu||[]),pts=P.hist.map(x=>x.pt);
 for(const l of [lv,lv-1,lv+1])if(l>=0&&l<5)for(const t of l===lv?ts:ts.slice(0,2)){let c=plPool(l,t).filter(x=>!P.used.has(x.id));if(!c.length)continue;
  const fr=c.filter(x=>!seen.has(x.id));if(fr.length)c=fr;
  if(t==='g'){const it=c.map(x=>({x,e:x.f()})),m=Math.min(...it.map(y=>pts.filter(p=>p!==undefined&&p===y.e.pt).length));c=it.filter(y=>pts.filter(p=>p!==undefined&&p===y.e.pt).length===m).map(y=>y.x)}
  const x=rnd(c);P.used.add(x.id);return x.f()}
 return null}
/* уровень следующего вопроса: между двумя соседними уровнями, ближе к оценке — чаще */
const plLv=th=>Math.max(0,Math.min(4,Math.floor(th)+(Math.random()<th-Math.floor(th)?1:0)));
function plStart(sv){L_PL=sv?{th:plEst(sv.h),used:new Set(sv.u),hist:sv.h}:{th:1.5,used:new Set(),hist:[]};
 return[{k:'sec',kind:'Тест на уровень',n:sv?`Продолжаем с вопроса ${sv.h.length+1}`:'Определим твой уровень',d:`${PL_N} вопросов, примерно 15 минут: грамматика, слова в контексте, чтение, слух и живая речь. Переводить не нужно. Тест подстраивается под тебя: ответил верно, дальше сложнее, ошибся, дальше проще. Не знаешь ответ, нажми «Не знаю», так уровень определится точнее. Можно выйти и продолжить позже.`},
  plItem(sv?plLv(L_PL.th):2,L_PL),{k:'gate'}]}
/* ответ записан: сохраняем тест, чтобы его можно было продолжить */
function plLog(e,ok,idk,pr){L_PL.hist.push({lv:e.bd,ok:!!ok,idk,t:e.t,c:e.c,pt:e.pt});S.plt={d:today(),h:L_PL.hist,u:[...L_PL.used],pr};save()}
let L_PL=null;
/* после каждого ответа: двигаем сложность и решаем, что дальше */
function plGate(){const P=L_PL,h=P.hist,last=h[h.length-1];if(!last)return;
 P.th=plEst(h);last.th=P.th;
 const lowStop=h.length>=16&&h.slice(-8).every(x=>x.lv===0)&&h.slice(-8).filter(x=>x.ok).length<=1;
 if(h.length>=PL_N||lowStop){L.q.splice(L.i+1);return}
 const it=plItem(plLv(P.th),P);if(!it){L.q.splice(L.i+1);return}
 L.q.push(it,{k:'gate'})}
/* итог: освоен уровень, темы которого знаешь хотя бы на ~2/3 */
function plResult(pr){const h=L_PL.hist,th=plEst(h);
 const m=Math.max(-1,Math.min(4,Math.floor(th-PL_M)));
 const per=PL_LV.map((l,i)=>{const xs=h.filter(x=>x.lv===i);return[l,xs.filter(x=>x.ok).length,xs.length]}).filter(x=>x[2]);
 let start=UNITS.length;
 if(m<4){const f=plBand(m+1);start=f.a;for(let u=f.a;u<=f.z;u++){const r=pr[u];if(!r||!r.every(Boolean)){start=u;break}}}
 /* по видам заданий: мало вопросов, поэтому оценка притянута к общей */
 const lb=x=>PL_LV[Math.max(0,Math.min(4,Math.floor(x-PL_M)))],sk=[['Грамматика','ge'],['Слова','v'],['Чтение','r'],['На слух','l'],['Живая речь','d']].map(([n,t])=>{const xs=h.filter(x=>t.includes(x.t));return[n,lb(plEst(xs,th,.5)),xs.filter(x=>x.ok).length,xs.length]}).filter(x=>x[3]);
 const weak=[...new Set(h.filter(x=>!x.ok&&x.pt!==undefined&&x.lv<=m+1).map(x=>x.pt))].sort((a,b)=>a-b).slice(0,6);
 return{m,th,start,label:m<0?'A1':PL_LV[m],per,sk,weak}}
