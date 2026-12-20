/* «Слова»: юниты по 20 частотных слов. Списки слов — как в 4000 Essential English Words 1,
   все определения, примеры, упражнения и рассказы — свои. */
/* юнит: слова «слово|часть речи|картинка|перевод|определение|пример», пары «осмысленно|нет», рассказ и вопросы «вопрос|верно|нет|нет» */
const WDS=[];
const wdLines=t=>t.trim().split('\n').map(l=>l.trim().split('|'));
function wdAdd(words,sense,emoji,title,text,qs){WDS.push({emoji,words:wdLines(words).map(([w,p,pic,ru,def,ex])=>({w,p,pic,ru,def,ex})),sense:wdLines(sense),
 story:{title,text:text.trim(),qs:wdLines(qs).map(([q,...o])=>[q,o])}})}

const WD1={
/* слово | часть речи | картинка | перевод | простое определение | пример */
words:`afraid|adj.|😨|испуганный, боится|feeling fear|My little brother is afraid of the dark.
agree|v.|🤝|соглашаться|to think the same as another person|I agree with you: this film is great.
angry|adj.|😠|сердитый|feeling mad about something bad|Dad was angry because I broke his cup.
arrive|v.|🚉|прибывать|to get to a place|Our train will arrive at nine.
attack|v.|⚔️|нападать|to try to hurt someone|The dog did not attack the cat.
bottom|n.|⬇️|дно, низ|the lowest part of something|My keys are at the bottom of the bag.
clever|adj.|🧠|умный, находчивый|quick to learn and understand|The clever girl opened the lock with a pin.
cruel|adj.|😈|жестокий|happy to hurt others|It is cruel to leave a dog without water.
finally|adv.|🏁|наконец|after a long time|We waited an hour, and finally the bus came.
hide|v.|🙈|прятать(ся)|to go where nobody can see you|The child likes to hide under the table.
hunt|v.|🏹|охотиться|to follow an animal in order to catch it|Owls hunt at night.
lot|n.|📚|много (a lot of)|a large number or amount|She has a lot of books.
middle|n.|🎯|середина|the centre of something|There is a tree in the middle of the garden.
moment|n.|⏱️|миг, момент|a very short time|Wait a moment, please.
pleased|adj.|😊|довольный|happy about something|The teacher was pleased with our work.
promise|v.|🤞|обещать|to say that you will certainly do something|I promise to call you tonight.
reply|v.|💬|отвечать|to give an answer|He did not reply to my message.
safe|adj.|🛟|в безопасности|not in danger|You are safe inside the house.
trick|n.|🎩|хитрость, фокус|something done to fool a person|The magician showed us a card trick.
well|adv.|👍|хорошо|in a good way|She speaks English well.`.split('\n').map(l=>{const[w,p,pic,ru,def,ex]=l.split('|');return{w,p,pic,ru,def,ex}}),
/* упражнение 2: первое предложение в каждой паре — осмысленное */
sense:[['You can hide a letter in a book.','You can hide the sky in your pocket.'],
['A safe place has no danger.','A safe place is full of hungry tigers.'],
['If you promise to come, your friends will wait for you.','If you promise to come, you should surely stay at home.'],
['A clever student finds the answer quickly.','A clever stone finds the answer quickly.'],
['The plane will arrive at the airport at six.','The airport will arrive at the plane at six.'],
['People are pleased when they get good news.','People are pleased when they lose their money.'],
['Fish can swim near the bottom of a lake.','The bottom of a lake is above the clouds.'],
['A moment is much shorter than a day.','A moment is much longer than a year.'],
['Cats sometimes hunt mice.','Mice usually hunt elephants.'],
['A cruel person likes to hurt others.','A cruel person always helps everyone.']],
story:{title:'The Fox and the Baker',text:`A *clever* fox lived near a small town. Every night he went out to *hunt*, but one winter he found nothing. He was very hungry.
In the *middle* of the town there was a bakery. The baker was not a *cruel* man, but he was *angry* because someone had taken *a lot* of his bread.
The fox saw the baker and was *afraid*. He tried to *hide* at the *bottom* of an empty box. For a *moment* he thought he was *safe*. Then the box moved.
"Please do not *attack* me!" said the fox. "I *promise* to help you."
"How can a fox help a baker?" the man asked.
"Mice eat your bread at night," the fox *replied*. "I can catch them."
The baker did not *agree* at first. He thought it was a *trick*. But he let the fox try.
In the morning the baker *arrived* at his shop and saw that all the bread was there. He was very *pleased*.
"You did your job *well*," he said. *Finally*, the fox had a warm home and food every day.`,
qs:[['Why was the fox hungry?',['He found nothing to hunt.','He did not like bread.','He was ill.']],
['Why was the baker angry?',['Someone had taken a lot of his bread.','The fox broke his window.','He woke up late.']],
['Where did the fox hide?',['In an empty box.','Under the baker’s bed.','Behind a tree.']],
['Who ate the bread at night?',['Mice.','The fox.','The baker’s dog.']],
['What did the fox get in the end?',['A home and food.','A lot of money.','A new friend in the forest.']]]}};

WD1.emoji='🦊';WDS.push(WD1);

let WDP=false,WDR={},WDN=null;
const wdMix=(a,seed)=>a.map((v,k)=>[((seed+1)*7919+(k+1)*104729)%1009,v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
/* все вопросы юнита: [правильный, варианты, текст, объяснение] */
function wdQs(n=WDN){const U=WDS[n],W=U.words,others=(i,f)=>[5,11,17].map(d=>f(W[(i+d)%W.length])),Q={a:[],b:[],c:[],d:[]};
 W.forEach((x,i)=>{const why=`${x.w} ${x.pic} — ${x.ru}. ${x.ex}`;
  if(i%2===0)Q.a.push([x.w,wdMix([x.w,...others(i,y=>y.w)],i+n),x.def,why]);
  else Q.b.push([x.def,wdMix([x.def,...others(i,y=>y.def)],i+n),x.w,why])});
 U.sense.forEach(([g,b],i)=>Q.c.push([g,wdMix([g,b],i+n),'Which sentence makes sense?','Осмысленное предложение: '+g]));
 U.story.qs.forEach(([q,o],i)=>Q.d.push([o[0],wdMix(o,i+n+3),q,'Ответ есть в тексте: '+o[0]]));
 return Q}
const wdTotal=n=>WDS[n].words.length+WDS[n].sense.length+WDS[n].story.qs.length;
function wdCard(k,m){const[a,o,t,why]=wdQs()[k][m],id=k+m,r=WDR[id];
 return`<div class="card tqq" id="wd${id}"><div class="tqt"><b>${m+1}.</b> ${esc(t)}</div><div class="tqo">${o.map((v,j)=>`<button class="opt ${r!==undefined?(v===a?'ok':v===r?'bad':''):''}" ${r!==undefined?'disabled':''} data-v="${esc(v)}" onclick="wdPick('${k}',${m},this.dataset.v)">${'abcd'[j]}. ${esc(v)}</button>`).join('')}</div>${r!==undefined?`<div class="tqw ${r===a?'ok':'bad'}"><b>${r===a?'Верно.':'Ошибка.'}</b> ${esc(why)}</div>`:''}</div>`}
/* прогресс: S.wd[юнит] = лучшее число верных за проход */
function wdPick(k,m,v){const id=k+m;if(WDR[id]!==undefined)return;WDR[id]=v;const Q=wdQs(),ok=v===Q[k][m][0];ok?S.ok++:S.no++;
 const good=Object.keys(WDR).filter(x=>WDR[x]===Q[x[0]][+x.slice(1)][0]).length;(S.wd=S.wd||{})[WDN]=Math.max(S.wd[WDN]||0,good);save();sfx(ok);
 document.getElementById('wd'+id).outerHTML=wdCard(k,m)}
function wdBack(){if(WDN===null){WDP=false;vTests()}else{WDN=null;wdPage()}$('#view').scrollTop=0}
function wdPage(){const back=`<button class="btn g" onclick="wdBack()">‹ Назад</button>`;
 if(WDN===null){$('#view').innerHTML=back+`<h2 style="margin:14px 0 4px">Слова: ${WDS.length} юнитов</h2><p class="mut" style="margin:0 0 12px;font-size:14px">По 20 слов: список, упражнения и рассказ.</p>`+WDS.map((U,n)=>{const d=(S.wd||{})[n];
   return`<button class="card rowcard" onclick="wdUnit(${n})"><span class="num">${n+1}</span><div><b>${U.emoji} ${esc(U.story.title)}</b><small>${d!==undefined?d+' из '+wdTotal(n)+' · ':''}${U.words.slice(0,4).map(x=>x.w).join(', ')}…</small></div><span class="arr">›</span></button>`}).join('');return}
 const U=WDS[WDN],Q=wdQs(),sec=(h,k)=>`<div class="sec">${h}</div>`+Q[k].map((_,m)=>wdCard(k,m)).join('');
 $('#view').innerHTML=back+`<h2 style="margin:14px 0 12px">Юнит ${WDN+1}: ${U.words.length} слов</h2>
 <div class="sec">Word list — нажми на слово, чтобы услышать</div>${U.words.map(x=>`<div class="card wdw" data-say="${esc(x.w+'. '+x.ex)}" onclick="speak(this.dataset.say)"><span class="wdpic">${x.pic}</span><div><b>${x.w}</b> <small>${x.p}</small> — ${x.ru}<div>${esc(x.def)}</div><i>→ ${esc(x.ex)}</i></div></div>`).join('')}
 ${sec('Exercise 1 · Part A. Choose the right word for the definition','a')}
 ${sec('Exercise 1 · Part B. Choose the right definition for the word','b')}
 ${sec('Exercise 2. Which sentence makes better sense?','c')}
 <div class="sec">Reading</div><div class="card tqp" style="white-space:pre-line"><b>${U.emoji} ${esc(U.story.title)}</b>\n\n${esc(U.story.text).replace(/\*([^*]+)\*/g,'<b>$1</b>')}</div>
 ${sec('Reading comprehension','d')}
 ${WDN+1<WDS.length?`<button class="btn" onclick="wdUnit(${WDN+1})">Юнит ${WDN+2} ›</button>`:''}`}
function wdUnit(n){WDN=n;WDR={};wdPage();$('#view').scrollTop=0}
function wdOpen(){WDP=true;WDN=null;wdPage();$('#view').scrollTop=0}
