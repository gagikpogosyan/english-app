/* Упражнения, которые в файле идут сплошным текстом (1612–1693): сделаны заданиями с проверкой.
   Прогресс: S.tx[номер] — отдельно от 5272 вопросов. Ответы составил ИИ. */
const TQX={};
let TQX_MAP={};
(()=>{
const W=(n,words,...ans)=>TQX[n]={k:'w',q:words.split('/').map(s=>s.trim()),a:ans};
const C=(n,q,opts,a,txt)=>TQX[n]={k:'c',q,o:opts,a,txt};
const I=(n,q,...a)=>TQX[n]={k:'i',q,a};
W(1613,'go / now / home / will / I','I will go home now');
W(1614,'give / the present / tomorrow / we / him / will','We will give him the present tomorrow');
W(1615,'her / met / last night / at / we / the station','We met her at the station last night');
W(1616,'was / last week / he / in hospital','He was in hospital last week');
W(1617,'in Greece / spend / I / will / next year / my holiday','I will spend my holiday in Greece next year');
W(1618,"must / at five o'clock / leave / we / the house","We must leave the house at five o'clock");
W(1619,'the library / take / I / the book / will / today / to','I will take the book to the library today');
W(1620,'my mum / breakfast / in the morning / made','My mum made breakfast in the morning');
W(1621,'tonight / want / to the cinema / to go / we','We want to go to the cinema tonight');
W(1622,'wrote / last week / they / at school / a test','They wrote a test at school last week');
W(1623,"leave / seven / in / must / at / the / we / house / o'clock / morning / the","We must leave the house at seven o'clock in the morning");
W(1624,'usually / on / her / she / grandparents / Saturday / visits / afternoon','She usually visits her grandparents on Saturday afternoon');
W(1625,"in / cinema / they / the / yesterday / of / met / o'clock / front / eight / at","They met in front of the cinema at eight o'clock yesterday","Yesterday they met in front of the cinema at eight o'clock","They met at eight o'clock in front of the cinema yesterday");
W(1626,"homework / with / couldn't / the / he / English / her / help","He couldn't help her with the English homework");
W(1627,"had / wasn't / yesterday / a / my / school / because / she / cold / at / sister","My sister wasn't at school yesterday because she had a cold","Yesterday my sister wasn't at school because she had a cold");
W(1628,'the / and / to / disco / movies / went / then / a / we / to','We went to a disco and then to the movies','We went to the movies and then to a disco');
W(1629,'usually / tennis / times / week / parents / three / play / a / my','My parents usually play tennis three times a week');
W(1630,'half / during / always / at / to / have / I / up / week / past / get / the / six','I always have to get up at half past six during the week','During the week I always have to get up at half past six');
W(1631,'news / them / we / the / afternoon / tell / tomorrow / will','We will tell them the news tomorrow afternoon','Tomorrow afternoon we will tell them the news');
W(1632,"still / them / and / found / the / dad / keys / hasn't / lost","Dad lost the keys and still hasn't found them");
W(1633,'always / the / Sunday / make / on / they / breakfast','They always make the breakfast on Sunday','On Sunday they always make the breakfast');
W(1634,'friends / plays / the / with / she / her / in / often / park','She often plays with her friends in the park');
W(1635,'bed / makes / he / his / never','He never makes his bed');
W(1636,'sometimes / on / play / we / Sunday / cards','We sometimes play cards on Sunday','Sometimes we play cards on Sunday','On Sunday we sometimes play cards');
W(1637,'hardly / the / watch / they / TV / afternoon / ever / in','They hardly ever watch TV in the afternoon');
W(1638,"o'clock / always / up / I / at / get / seven","I always get up at seven o'clock");
W(1639,'have / lunch / fish / seldom / for / we','We seldom have fish for lunch');
W(1640,'rarely / bus / work / by / to / go / they','They rarely go to work by bus');
W(1641,'reads / sister / the / my / newspaper / often','My sister often reads the newspaper');
W(1642,'weekends / usually / boys / football / the / at / play','The boys usually play football at weekends');
W(1643,'is / near / school / There / new / a / our / cinema','There is a new cinema near our school','There is a new school near our cinema');
W(1644,'got / my / problem / I / with / have / homework / a','I have got a problem with my homework');
W(1645,'when / can / help / she / thinks / problem / we / Mary / has / her / a','Mary thinks we can help her when she has a problem');
W(1646,"well / think / your / very / I / don't / father / drives","I don't think your father drives very well");
W(1647,'to / we / On / a / restaurant / sometimes / Sundays / go','On Sundays we sometimes go to a restaurant','We sometimes go to a restaurant on Sundays','Sometimes we go to a restaurant on Sundays');
W(1648,'circus / went / with / we / ago / the / Two / my / to / parents / months','Two months ago we went to the circus with my parents','We went to the circus with my parents two months ago');
W(1649,'did / very / The / trick / well / magician / his','The magician did his trick very well');
W(1650,'after / Jim / sister / Mother / look / asked / his / to / younger','Mother asked Jim to look after his younger sister');
W(1651,'her / Cindy / you / I / found / Can / tell / that / have / necklace','Can you tell Cindy that I have found her necklace');
W(1652,'way / on / bike / Mike / on / is / his / to / his / school','Mike is on his way to school on his bike');
W(1653,"o'clock / by / are / sure / make / you / eight / here","Make sure you are here by eight o'clock");
W(1654,'Ireland / liked / much / in / was / month / very / I / and / last / there / it / I','I was in Ireland last month and I liked it very much there','Last month I was in Ireland and I liked it very much there');
W(1655,'arrested / murder / man / the / who / a / of / was / police / guilty','The police arrested a man who was guilty of murder');
W(1656,'George / bus / morning / work / the / every / to / takes','George takes the bus to work every morning','Every morning George takes the bus to work');
W(1657,'news / phoned / immediately / When / I / heard / her / the / I','When I heard the news I phoned her immediately','When I heard the news I immediately phoned her','I phoned her immediately when I heard the news');
W(1658,'shopping / Monday / open / mall / next / will / the / new','The new shopping mall will open next Monday');
W(1659,'minutes / name / remembered / after / her / few / I / a','I remembered her name after a few minutes','After a few minutes I remembered her name');
W(1660,'tried / before / you / this / Have / ever','Have you ever tried this before');
W(1661,"days / going / for / Boston / week / to / I'm / few / next / a","I'm going to Boston for a few days next week","Next week I'm going to Boston for a few days");
W(1662,"see / party / you / Tom's / Friday / didn't / at / last / I","I didn't see you at Tom's party last Friday");
W(1663,'alarm / immediately / got / rang / the / of / the / When / bed / out / I','When the alarm rang I got out of the bed immediately','When the alarm rang I immediately got out of the bed','I immediately got out of the bed when the alarm rang','I got out of the bed immediately when the alarm rang');
W(1664,"were / while / couldn't / find / for / We / for / but / looking / a / it / it","We were looking for it for a while but couldn't find it");
const TF=['True','False','Doesn’t say'];
C('1665/1','Michael Palin has never moved house.',TF,2,'Michael Palin has travelled all over the world several times but he has lived in the same house in London since 1968.');
C('1665/2','He acted in the first Monty Python film in 1989.',TF,1,'Some of you might remember him from the Monty Python films he acted in between 1969 and 1983, but in 1989, Michael started doing TV travel programmes for the BBC. He’s now more famous for his travel books and DVDs than for his acting.');
C('1665/3','He travelled around the world in 80 days by plane.',TF,1,'His first series Around the World in 80 days followed the same route as the Jules Verne novel of the same name. And like Phileas Fogg, the hero of the book, Michael didn’t get on a plane.');
C('1665/4','When he was in India, he met the Dalai Lama.',TF,0,'His programmes have taken Michael from the North to the South Pole, around the Pacific Ocean, across the Sahara desert, up into the Himalayas and through Eastern Europe. He has had breakfast in Alaska, Sunday lunch at 5,000 metres on Mount Everest, and slept in a tent in Antarctica. He’s met the Dalai Lama in India, done Tai Chi in Shanghai and driven one of the last steam trains in Poland.');
C('1665/5','There are three steam trains in Poland.',TF,2);
C('1665/6','Michael is going to do another TV series in May.',TF,2,'It’s hard to believe that Michael Palin hasn’t been everywhere, but there are still places he would like to visit: Syria, Georgia, Brazil, Argentina – the list goes on. He hasn’t got any plans for another TV series at the moment – but I’m sure it won’t be long before he’s off on his travels again.');
I(1672,'Напиши слово: There are thousands of trees. (f…)','forest');
I(1673,'Напиши слово: You can buy fruit and vegetables here. (m…)','market');
I(1674,'Напиши слово: You can often swim outdoors here. (l…)','lake','lido');
I(1675,'Напиши слово: People like climbing these. (m…)','mountains');
I(1676,'Напиши слово: It’s smaller than a town. (v…)','village');
I(1677,'Напиши слово: You can only walk on these roads, not drive. (p…s)','paths');
I(1678,'Напиши слово: Not safe. (d…)','dangerous');
const box=['corner','moustache','musical','short','van'],grp=(n,q,w)=>C(n,'Какое слово добавить в группу: '+q,box,box.indexOf(w));
grp(1681,'park, square, road','corner');grp(1682,'helicopter, tram, lorry','van');grp(1683,'beard, glasses, make-up','moustache');grp(1684,'slim, overweight, tall','short');grp(1685,'romantic, horror, sci-fi','musical');
I('1687/1','Вставь предлог: Mike’s ___ the phone.','on');
I('1687/2','Вставь предлог: He’s chatting ___ his sister.','to','with');
I(1688,'Вставь предлог: She always takes photos ___ buildings.','of');
I(1689,'Вставь предлог: I’m waiting ___ a tram. It’s late.','for');
I('1690/1','Вставь предлог: Eddie’s always talking ___ rugby.','about');
I('1690/2','Вставь предлог: He often listens ___ sport on the radio.','to');
I(1691,'Вставь предлог: We looked ___ her holiday photos.','at');
I(1692,'Вставь предлог: It’s a good idea not to think ___ your problems all the time.','about');
C(1693,'My father ___ an accountant.',['are','is','am'],1);
/* блок 1612–1693: заменяется вместе с остальными в tests_ex2.js */
const keys=Object.keys(TQX),num=k=>parseFloat(k.replace('/','.'));keys.sort((a,b)=>num(a)-num(b));
TQX_MAP['0:1656']=keys;
})();
/* ответы на странице */
let TQXR={};
const tqxNorm=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/[.,?!]/g,'').replace(/\s+/g,' ').trim();
function tqxTitle(x){return x.h!==undefined?(x.tip||x.h):x.k==='w'?'Составь предложение: нажимай слова по порядку. Время — в конце.':''}
function tqx(k){const x=TQX[k],r=TQXR[k]||{},done=r.ok!==undefined,no=TQX[k].no||String(k).split('/')[0];let body;
 if(x.k==='w'){const pick=r.p||[];body=`<div class="tqxline">${pick.map((j,n)=>`<button class="chip" ${done?'disabled':''} onclick="tqxBack('${k}',${n})">${esc(x.q[j])}</button>`).join('')||'<span class="mut">…</span>'}</div><div class="tqxbank">${x.q.map((w,j)=>`<button class="chip" ${done||pick.includes(j)?'disabled':''} onclick="tqxWord('${k}',${j})">${esc(w)}</button>`).join('')}</div>`}
 else if(x.k==='c')body=`<div class="tqo">${x.o.map((v,j)=>`<button class="opt ${done?([].concat(x.a).includes(j)?'ok':j===r.g?'bad':''):''}" ${done?'disabled':''} onclick="tqxChoose('${k}',${j})">${String.fromCharCode(65+j)}) ${esc(v)}</button>`).join('')}</div>`;
 else body=`<div class="tqin"><input id="tqx${k}" autocomplete="off" autocapitalize="off" value="${done?esc(r.g):''}" ${done?'disabled':''} placeholder="впиши ответ"><button class="btn" ${done?'disabled':''} onclick="tqxType('${k}')">Проверить</button></div>`;
 const right=x.k==='w'?x.a[0]:x.k==='c'?x.o[[].concat(x.a)[0]]:x.a[0];
 return`<div class="card tqq" id="tqxc${k}">${x.txt?`<div class="tqp" style="margin-bottom:10px">${esc(x.txt)}</div>`:''}${tqxTitle(x)?`<small class="tqhint">${tqxTitle(x)}</small>`:''}<div class="tqt"><b>${esc(no)}.</b> ${x.k==='w'?'':esc(x.q)}</div>${body}${done?`<div class="tqw ${r.ok?'ok':'bad'}"><b>${r.ok?'Верно.':'Ошибка. Правильно: '+esc(right)+'.'}</b></div>`:''}</div>`}
function tqxDraw(k){document.getElementById('tqxc'+k).outerHTML=tqx(k)}
function tqxEnd(k,ok){TQXR[k].ok=ok;(S.tx=S.tx||{})[k]=ok?1:0;ok?S.ok++:S.no++;save();sfx(ok);tqxDraw(k)}
function tqxWord(k,j){const x=TQX[k],r=TQXR[k]=TQXR[k]||{p:[]};if(r.ok!==undefined||r.p.includes(j))return;r.p.push(j);
 if(r.p.length<x.q.length)return tqxDraw(k);const s=tqxNorm(r.p.map(i=>x.q[i]).join(' '));tqxEnd(k,x.a.some(a=>tqxNorm(a)===s))}
function tqxBack(k,n){const r=TQXR[k];if(!r||r.ok!==undefined)return;r.p.splice(n,1);tqxDraw(k)}
function tqxChoose(k,j){if(TQXR[k])return;TQXR[k]={g:j};tqxEnd(k,[].concat(TQX[k].a).includes(j))}
function tqxType(k){const g=document.getElementById('tqx'+k).value.trim();if(!g||TQXR[k])return;TQXR[k]={g};tqxEnd(k,TQX[k].a.some(a=>tqxNorm(a)===tqxNorm(g)))}
