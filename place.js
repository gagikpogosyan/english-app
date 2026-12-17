// Тест на уровень: адаптивный (как компьютерные тесты Cambridge / EF SET), от A1 до C1.
// После каждого ответа уровень пересчитывается по всем ответам сразу (метод максимального правдоподобия, как в IRT),
// с поправкой на угадывание: из 4 вариантов четверть угадывается наугад, а «Не знаю» угадыванием не бывает.
// Следующий вопрос — того уровня, где сейчас оценка. Уровень освоен, если его темы знаешь примерно на 2/3.
// Задания A1–B1 берутся из юнитов курса, B2 и C1 — из банка ниже (уровни выше программы курса).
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
// аудирование: слышишь фразу, выбираешь смысл
const PL_L={B2:[
 ['If you’d told me earlier, I could have helped you.','Если бы ты сказал раньше, я бы смог помочь','Ты сказал раньше, и я помог|Если скажешь раньше, я помогу|Я не смогу помочь, даже если скажешь'],
 ['I’m used to working late, so it doesn’t bother me.','Я привык работать допоздна, меня это не беспокоит','Раньше я работал допоздна|Мне надоело работать допоздна|Я собираюсь работать допоздна'],
 ['The meeting has been put off until next week.','Встречу перенесли на следующую неделю','Встречу отменили совсем|Встреча прошла на прошлой неделе|Встречу провели раньше'],
 ['She must have forgotten about our appointment.','Она, наверное, забыла о нашей встрече','Она должна была забыть о встрече|Она не могла забыть о встрече|Ей нельзя забывать о встрече']],
 C1:[
 ['Little did we know that the project would be cancelled.','Мы и не подозревали, что проект отменят','Мы немного знали об отмене проекта|Мы знали, что проект отменят|Проект почти отменили'],
 ['Had it not been for her help, we would never have finished on time.','Если бы не её помощь, мы бы ни за что не успели','Она не помогла, и мы не успели|С её помощью мы закончили раньше срока|Нам не нужна была её помощь'],
 ['His explanation simply didn’t hold water.','Его объяснение было неубедительным','Его объяснение было очень подробным|Он отказался что-либо объяснять|Его объяснение все сразу поняли'],
 ['No sooner had I sat down than the phone rang.','Едва я сел, как зазвонил телефон','Я сел только после звонка телефона|Телефон не звонил, пока я сидел|Я сел, потому что зазвонил телефон']]};
const plGram=(x,lvl,bd)=>({k:'choice',key:null,kind:`Тест на уровень: ${lvl}, грамматика и лексика`,title:'Выбери правильный вариант',sent:x[0],opts:shuf([x[1],...x[2].split('|')]),ans:x[1],bd,lv:lvl});
const plListen=(x,lvl,bd)=>({k:'choice',key:null,kind:`Тест на уровень: ${lvl}, на слух`,title:'Послушай и выбери смысл фразы',listen:x[0],opts:shuf([x[1],...x[2].split('|')]),ans:x[1],bd,lv:lvl,ru:1});
const PL_LV=['A1','A2','B1','B2','C1'],PL_N=30,PL_IDK='Не знаю',PL_M=.4;
const plSig=x=>1/(1+Math.exp(-x));
/* оценка уровня по всем ответам: θ = L значит «темы уровня L знаешь наполовину» */
function plEst(h){const ni=h.filter(x=>x.idk).length,nw=h.filter(x=>!x.ok&&!x.idk).length,r=Math.min(.9,(ni+.5)/(ni+nw+1));let best=-1e9,bt=1.5;
 for(let t=-1.5;t<=5.5;t+=.05){let ll=-((t-1.5)**2)/4.5;for(const x of h){const k=plSig(1.7*(t-x.lv));ll+=Math.log(x.ok?k+(1-k)*(1-r)/4:x.idk?(1-k)*r:(1-k)*(1-r)*.75)}if(ll>best){best=ll;bt=t}}
 return bt}
const PL_BANDS=[{lvl:'A1',a:0,z:10},{lvl:'A2',a:11,z:15},{lvl:'B1',a:16,z:21},{lvl:'B2',a:22,z:26},{lvl:'C1',a:27,z:31}];
/* одно задание нужного уровня: грамматика, слово или аудирование, без повторов */
function plItem(lv,used){for(let t=0;t<30;t++){let it;const r=Math.random();
  if(lv<3||r<.5){const b=PL_BANDS[lv],u=UNITS[b.a+Math.floor(Math.random()*(b.z-b.a+1))];
   if(r<.6&&lv<3||r<.3){const g=rnd(u.gram);it={...exGram(g),key:null,pt:u.ui,sayAfter:null,kind:'Грамматика'}}
   else{const w=rnd(u.words),m=r<.82?'ru2w':'listen';it={...exWord(w,m),key:null,pt:u.ui,sayAfter:null,note:'',kind:m==='listen'?'На слух':'Слова'}}}
  else{const L2=PL_LV[lv];if(r<.85)it={...plGram(rnd(lv===3?PL_B2:PL_C1),L2,lv),kind:'Грамматика и лексика'};else it={...plListen(rnd(PL_L[L2]),L2,lv),kind:'На слух'}}
  const id=lv+'|'+(it.sent||it.listen||it.ans||'')+'|'+it.ans;if(used.has(id))continue;used.add(id);
  it.bd=lv;it.kind='Тест на уровень · '+it.kind;if(it.opts)it.opts=[...it.opts,PL_IDK];return it}
 return null}
function plStart(){L_PL={th:1.5,st:1,used:new Set(),hist:[]};
 return[{k:'sec',kind:'Тест на уровень',n:'Определим твой уровень',d:'Около 30 вопросов, 6–8 минут, уровни от A1 до C1 вперемешку. Тест подстраивается под тебя: ответил верно — следующий вопрос сложнее, ошибся — проще. Не знаешь ответ — нажми «Не знаю», не угадывай: так уровень определится точнее.'},
  plItem(2,L_PL.used),{k:'gate'}]}
let L_PL=null;
/* после каждого ответа: двигаем сложность и решаем, что дальше */
function plGate(){const P=L_PL,h=P.hist,last=h[h.length-1];if(!last)return;
 P.th=plEst(h);last.th=P.th;
 const lowStop=h.length>=10&&h.slice(-6).every(x=>x.lv===0)&&h.slice(-6).filter(x=>x.ok).length<=1;
 if(h.length>=PL_N||lowStop){L.q.splice(L.i+1);return}
 const lv=Math.max(0,Math.min(4,Math.round(P.th))),it=plItem(lv,P.used)||(lv>0&&plItem(lv-1,P.used));if(!it){L.q.splice(L.i+1);return}
 L.q.push(it,{k:'gate'})}
/* итог: освоен уровень, темы которого знаешь хотя бы на ~2/3 */
function plResult(pr){const h=L_PL.hist,th=plEst(h);
 const m=Math.max(-1,Math.min(4,Math.floor(th-PL_M)));
 const per=PL_LV.map((l,i)=>{const xs=h.filter(x=>x.lv===i);return[l,xs.filter(x=>x.ok).length,xs.length]}).filter(x=>x[2]);
 let start=UNITS.length;
 if(m<4){const f=PL_BANDS[m+1];start=f.a;for(let u=f.a;u<=f.z;u++){const r=pr[u];if(!r||!r.every(Boolean)){start=u;break}}}
 return{m,th,start,label:m<0?'A1':PL_LV[m],per}}
