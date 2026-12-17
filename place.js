// Тест на уровень: адаптивный, от A1 до C1.
// Блоки идут по возрастанию сложности. После каждого блока — «ворота»: если блок решён меньше чем на 60%,
// тест заканчивается (дальше будет только сложнее), иначе добавляется следующий блок.
// Блок A1–B1 строится из заданий юнитов курса, B2 и C1 — из банка ниже (уровни выше программы курса).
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
/* блоки теста: A1 (юниты 1–11), A2 (12–16), B1 (17–22), B2, C1 */
const PL_BANDS=[{lvl:'A1',a:0,z:10},{lvl:'A2',a:11,z:15},{lvl:'B1',a:16,z:21},{lvl:'B2'},{lvl:'C1'}];
function plBand(i){const b=PL_BANDS[i],q=[];
 if(b.a!==undefined){const us=UNITS.slice(b.a,b.z+1);
  us.forEach(u=>q.push({...exGram(rnd(u.gram)),key:null,pt:u.ui,bd:i,kind:`Тест на уровень: ${b.lvl}, грамматика`,sayAfter:null}));
  const ws=shuf(us.flatMap(u=>u.words)),nw=i===0?3:2;
  ws.slice(0,nw).forEach((w,j)=>q.push({...exWord(w,j===nw-1?'listen':'ru2w'),key:null,bd:i,kind:`Тест на уровень: ${b.lvl}, ${j===nw-1?'на слух':'слова'}`,sayAfter:null,note:''}));
  return q}
 const bank=b.lvl==='B2'?PL_B2:PL_C1;
 return[...shuf(bank).slice(0,6).map(x=>plGram(x,b.lvl,i)),...shuf(PL_L[b.lvl]).slice(0,2).map(x=>plListen(x,b.lvl,i))]}
/* A1 идёт с короткой проверкой после 6 заданий: если почти всё мимо — не мучаем человека остальными */
function plStart(){const a1=plBand(0),first=a1.slice(0,6),rest=a1.slice(6);
 return[{k:'sec',kind:'Тест на уровень',n:'Определим твой уровень',d:'От A1 до C1. Задания постепенно усложняются, а тест сам заканчивается, когда они становятся слишком трудными — поэтому вопросов от 6 до 46. Не знаешь ответ — выбирай наугад, это нормально.'},
  ...first,{k:'gate',bd:0,soft:1,more:rest},...rest,{k:'gate',bd:0}]}
/* ворота: решаем, продолжать ли */
function plGate(e){const r=L.bd[e.bd]||[0,0],p=r[1]?r[0]/r[1]:0;
 if(e.soft){if(r[0]<=1){L.q.splice(L.i+1);L.stop=PL_BANDS[0].lvl}return}
 if(p<.6||e.bd+1>=PL_BANDS.length){L.q.splice(L.i+1);return}
 const nb=e.bd+1;L.q.push({k:'sec',kind:'Тест на уровень',n:`Уровень ${PL_BANDS[nb].lvl}`,d:nb>=3?'Дальше задания выше программы курса — проверим, насколько хорошо ты знаешь английский.':'Хорошо идёшь. Задания становятся сложнее.'},...plBand(nb),{k:'gate',bd:nb})}
/* итог: уровень и место старта */
function plResult(pr,bd){const pc=i=>{const r=bd[i];return r&&r[1]?r[0]/r[1]:null};let lvl=-1;
 for(let i=0;i<PL_BANDS.length;i++){const p=pc(i);if(p!==null&&p>=.7)lvl=i;else break}
 let start=UNITS.length;
 if(lvl<2){const f=PL_BANDS[lvl+1];start=f.a;for(let u=f.a;u<=f.z;u++){const r=pr[u];if(!r||!r[0]){start=u;break}}}
 return{lvl,start,label:lvl<0?'A1':PL_BANDS[lvl].lvl,bands:PL_BANDS.map((b,i)=>[b.lvl,pc(i)]).filter(x=>x[1]!==null)}}
