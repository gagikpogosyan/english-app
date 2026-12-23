// Генератор грамматических заданий: одна схема, каждый раз новые подлежащие, глаголы и дополнения.
// Формат такой же, как у заданий юнитов: {q: 'предложение с ___', a: 'ответ || вариант', d: [неверные варианты]}.
// Формы прошедшего времени берутся из таблицы неправильных глаголов (IRR) основного скрипта.
'use strict';
const GENV=[['work','in an office'],['play','football'],['watch','TV'],['live','in a big city'],['cook','dinner'],['study','English'],['like','coffee'],['want','a new phone'],['visit','my parents'],['clean','the kitchen'],['call','my friend'],['help','my brother'],['listen','to music'],['walk','to work'],['finish','work at six'],['use','a laptop'],['wash','the car'],['open','the window'],
 ['go','to the gym'],['eat','breakfast'],['drink','tea'],['buy','bread'],['see','a film'],['make','a cake'],['take','a taxi'],['read','a book'],['write','an email'],['drive','to work'],['meet','my friends'],['have','lunch'],['do','homework'],['come','home late'],['speak','English'],['swim','in the sea'],['run','in the park'],['send','a message'],['forget','my password']];
const GENS=[['I',1],['You',2],['He',3],['She',3],['We',2],['They',2],['My brother',3],['Anna',3],['My friends',2],['Our boss',3]];
const GDOUBLE=['swim','run','get','sit','shop','stop','plan','forget'];
const gIrr=v=>typeof IRR!=='undefined'&&IRR.find(x=>x.v1===v);
const gFirst=s=>s.split(/\s*\/\s*/)[0];
const gPast=v=>{const r=gIrr(v);if(r)return gFirst(r.v2);if(/e$/.test(v))return v+'d';if(/[^aeiou]y$/.test(v))return v.slice(0,-1)+'ied';return v+'ed'};
const gV3=v=>{const r=gIrr(v);return r?gFirst(r.v3):gPast(v)};
const g3=v=>v==='have'?'has':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':/(s|sh|ch|x|o)$/.test(v)?v+'es':v+'s';
const gIng=v=>GDOUBLE.includes(v)?v+v.slice(-1)+'ing':/[^e]e$/.test(v)&&v!=='be'?v.slice(0,-1)+'ing':v+'ing';
const gBe=p=>p===1?'am':p===3?'is':'are';
const gWas=p=>p===2?'were':'was';
const gHave=p=>p===3?'has':'have';
const gLow=s=>s==='I'?s:/^(He|She|We|You|They|My|Our)\b/.test(s)?s[0].toLowerCase()+s.slice(1):s;
const gPick=a=>a[Math.random()*a.length|0];
const gAns=(s,aux,rest)=>`${aux} ${rest}`;
const gSub=f=>{const[s,p]=gPick(GENS);return f(s,p)};
const gVerb=()=>gPick(GENV);const gVerbC=()=>gPick(GENV.filter(x=>!['like','want','finish','forget'].includes(x[0]))); // для Continuous: без глаголов состояния
const gItem=(q,a,d)=>({q,a,d:[...new Set(d.filter(x=>x&&x!==a.split(' || ')[0]))].slice(0,3)});
const GCOMP=[['big'],['small'],['cheap'],['old'],['fast'],['tall'],['happy'],['easy'],['busy'],['hot'],['expensive'],['interesting'],['beautiful'],['popular'],['good','better','best'],['bad','worse','worst']];
const GLONG=['expensive','interesting','beautiful','popular'];
const gComp=a=>{const x=GCOMP.find(c=>c[0]===a);if(x&&x[1])return x[1];if(GLONG.includes(a))return'more '+a;if(/[^aeiou]y$/.test(a))return a.slice(0,-1)+'ier';if(['big','hot','thin','fat'].includes(a))return a+a.slice(-1)+'er';if(/e$/.test(a))return a+'r';return a+'er'};
const gSup=a=>{const x=GCOMP.find(c=>c[0]===a);if(x&&x[2])return'the '+x[2];const c=gComp(a);return'the '+(c.startsWith('more ')?'most '+a:c.replace(/er$/,'est'))};
const GPAS=[['speak','English','in many countries',0],['make','These phones','in China',1],['build','This bridge','in 1990',0],['write','The book','by a famous author',0],['clean','The rooms','every day',1],['send','The emails','every morning',1],['sell','Tickets','online',1],['grow','Coffee','in Brazil',0],['paint','The picture','in 1889',0],['deliver','The pizza','in 30 minutes',0]];
const GEN={
 u1:()=>gSub((s,p)=>gItem(`${s} ___ ${gPick(['at home','tired','from Moscow','happy','in the office','late','hungry'])}.`,gBe(p),['am','is','are','be'])),
 u2:()=>gSub((s,p)=>Math.random()<.5?gItem(`${s} ___ at work today. (отрицание)`,p===1?"am not":p===3?"isn't || is not":"aren't || are not",["don't","isn't",'not',"aren't","doesn't"]):gItem(`___ ${gLow(s)} ${gPick(['ready','at home','at work','busy'])}?`,cap(gBe(p)),['Am','Is','Are','Do','Does'])),
 u6:()=>{const[v,o]=gVerb(),[s,p]=gPick(GENS.filter(x=>x[1]!==3));return Math.random()<.6?gItem(`${s} ___ (${v}) ${o} every day.`,v,[g3(v),gIng(v),gBe(p)+' '+v]):gItem(`${s} ___ (not ${v}) ${o}.`,`don't ${v} || do not ${v}`,[`doesn't ${v}`,`not ${v}`,`${gBe(p)} not ${v}`])},
 u7:()=>{const[v,o]=gVerb(),[s]=gPick(GENS.filter(x=>x[1]===3)),r=Math.random();
  if(r<.5)return gItem(`${s} ___ (${v}) ${o} every day.`,g3(v),[v,gIng(v),'is '+v]);
  if(r<.8)return gItem(`${s} ___ (not ${v}) ${o}.`,`doesn't ${v} || does not ${v}`,[`don't ${v}`,`doesn't ${g3(v)}`,`isn't ${v}`]);
  return gItem(`___ ${gLow(s)} ${v} ${o}?`,'Does',['Do','Is','Are'])},
 u10:()=>{const[v,o]=gVerb();return gSub(s=>gItem(`${s} ___ (can / ${v}) ${o}.`,`can ${v}`,[`can ${g3(v)}`,`can to ${v}`,`cans ${v}`]))},
 u11:()=>{const[v,o]=gVerbC();return gSub((s,p)=>gItem(`${s} ___ (${v}) ${o} now.`,gAns(s,gBe(p),gIng(v)),[gIng(v),`${gBe(p)} ${v}`,g3(v)]))},
 u12:()=>gSub((s,p)=>gItem(`${s} ___ ${gPick(['at home','tired','at work','in London','late','happy','ill'])} yesterday.`,gWas(p),['was','were','is','are'])),
 u13:()=>{const[v,o]=gVerb(),r=Math.random();return gSub((s,p)=>r<.55?gItem(`${s} ___ (${v}) ${o} yesterday.`,gPast(v),[v,g3(v),'did '+v]):r<.85?gItem(`${s} ___ (not ${v}) ${o} last week.`,`didn't ${v} || did not ${v}`,[`didn't ${gPast(v)}`,`don't ${v}`,`wasn't ${v}`]):gItem(`___ ${gLow(s)} ${v} ${o} yesterday?`,'Did',['Do','Was','Does']))},
 u14:()=>{const[v,o]=gVerb();return gSub((s,p)=>Math.random()<.6?gItem(`${s} ___ (${v}) ${o} tomorrow. (going to)`,gAns(s,gBe(p),`going to ${v}`),[`going to ${v}`,`${gBe(p)} go to ${v}`,`will to ${v}`]):gItem(`I think ${gLow(s)} ___ (${v}) ${o} next year. (will)`,`will ${v}`,[`will ${g3(v)}`,`will to ${v}`,`${gBe(p)} ${v}`]))},
 u15:()=>{const[x,y,as]=gPick([['This car','that car',['fast','cheap','expensive','old','big','small','good']],['London','my city',['big','expensive','old','beautiful','interesting','busy']],['Tea','coffee',['cheap','popular','hot','good']],['My new laptop','my old laptop',['fast','expensive','big','good','small']],['Today','yesterday',['hot','busy','easy','bad']],['This hotel','that hotel',['cheap','expensive','big','popular','good','beautiful']]]),a=gPick(as);
  if(Math.random()<.6)return gItem(`${x} is ___ (${a}) than ${y}.`,gComp(a),[a,GLONG.includes(a)?a+'er':'more '+a,gSup(a)]);
  return gItem(`It is ___ (${a}) ${gPick(['hotel','restaurant','park','shop'])} in our town.`,gSup(a),[gComp(a),'the '+a,'the more '+a])},
 u16:()=>{const[v,o]=gVerb();return gSub((s,p)=>Math.random()<.6?gItem(`${s} ___ (${v}) ${o} many times.`,gAns(s,gHave(p),gV3(v)),[`${gHave(p)} ${v}`,gPast(v),`${gBe(p)} ${gV3(v)}`]):gItem(`___ you ever ${gV3(v)} ${o}?`,'Have',['Did','Do','Has']))},
 u17:()=>{const[v,o]=gVerbC();return gSub((s,p)=>gItem(`At 8 pm yesterday ${gLow(s)} ___ (${v}) ${o}.`,`${gWas(p)} ${gIng(v)}`,[gPast(v),`${gWas(p)} ${v}`,`${gBe(p)} ${gIng(v)}`]))},
 u18:()=>{const f=Math.random()<.5,t=f?gPick(['three years','two months','a long time','ten minutes','a week']):gPick(['2019','Monday','last summer','January','I was a child']);
  if(Math.random()<.25)return gItem(`I moved here three years ___.`,'ago',['for','since','before']);
  return gItem(`I have lived here ___ ${t}.`,f?'for':'since',['for','since','ago','from'])},
 u19:()=>{const[v,o]=gVerb(),m=gPick(['must','should']);return gSub(s=>gItem(`${s} ___ (${m} / ${v}) ${o}.`,`${m} ${v}`,[`${m} to ${v}`,`${m} ${g3(v)}`,`${m} ${gIng(v)}`]))},
 u20:()=>{const[v,o]=gVerb();if(Math.random()<.5)return gSub((s,p)=>gItem(`If ${gLow(s)} ___ (${v}) ${o}, everyone will be happy.`,p===3?g3(v):v,[`will ${v}`,gPast(v),gIng(v)]));
  return gItem(`If I have time tomorrow, I ___ (${v}) ${o}.`,`will ${v} || 'll ${v}`,[v,`would ${v}`,`will ${g3(v)}`])},
 u21:()=>{const[v,s,rest,pl]=gPick(GPAS),past=/^in 1|^in 19|^in 20/.test(rest);const aux=past?(pl?'were':'was'):(pl?'are':'is');
  return gItem(`${s} ___ (${v}) ${rest}.`,`${aux} ${gV3(v)}`,[`${aux} ${v}`,gV3(v),`${pl?'is':'are'} ${gV3(v)}`])},
 u22:()=>{const[v,o]=gVerb();return gItem(`When I was a child, I ___ (${v}) ${o}.`,`used to ${v}`,[`use to ${v}`,`used to ${gPast(v)}`,`was used to ${v}`])}};
// n разных заданий для юнита (без повторов предложения)
function genItems(u,n){const f=GEN[u.id];if(!f)return[];const out=[],seen=new Set();let g=0;
 while(out.length<n&&g++<3000){let it;try{it=f()}catch(e){break}if(!it||seen.has(it.q)||(g<2500&&!recOf(exGram(it).sayAfter)))continue;seen.add(it.q);out.push({...it,key:null,gen:1})}
 return out}
