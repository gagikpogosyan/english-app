/* Расширение A2. Формат описан в plus_a1.js. Добавлять только в конец списков. */
'use strict';
Object.assign(PLUS,{
u12:{w:`this morning|сегодня утром|I was at the bank this morning.
in the evening|вечером|We were at home in the evening.
concert|концерт|The concert was great.
crowded|многолюдный|The beach was crowded.
empty|пустой|The office was empty.
wonderful|чудесный|The holiday was wonderful.
awful|ужасный|The food was awful.
excited|взволнованный, в предвкушении|The children were very excited.
bored|скучающий|I was bored at the party.
beach|пляж|We were on the beach all day.
childhood|детство|My childhood was happy.
absent|отсутствующий|Two students were absent yesterday.`,
g:[['The children ___ very excited.','were','was|are'],['Why ___ you absent yesterday?','were','was|did'],['There ___ a lot of people at the concert.','were','was|is'],['It ___ crowded. The beach was empty. (не было)','wasn\'t || was not','weren\'t|didn\'t'],['Where ___ you born?','were','was|did'],['There ___ a problem this morning.','was','were|did'],['Was the food good? — No, it ___.','wasn\'t || was not','weren\'t|didn\'t']],
o:[['Где ты родился?','Where were you born'],['Концерт был отличный.','The concert was great'],['На пляже было много людей.','There were a lot of people on the beach'],['Почему тебя не было вчера?','Why were you absent yesterday'],['Еда была ужасная.','The food was awful']],
tk:[['Where were you last Saturday? How was it?','Где ты был в прошлую субботу? Как всё прошло?','I was at a concert with my friends. It was great, but the place was crowded.'],['Where were you born? What was your childhood like?','Где ты родился? Каким было твоё детство?','I was born in a small town. My childhood was happy, and my grandparents were always near.']]},
u13:{w:`came|пришёл, приехал|My friends came at six.
ate|ел|We ate fish on the beach.
drank|пил|I drank three cups of coffee.
got up|встал|I got up late on Sunday.
took|взял|She took a lot of photos.
gave|дал, подарил|He gave me a book.
wrote|написал|I wrote a long email.
read|читал|She read the whole book yesterday.
cleaned|убрал|We cleaned the flat.
watched|смотрел|They watched a film.
arrived|прибыл|We arrived at ten.
slept|спал|The baby slept all night.`,
g:[['She ___ a lot of photos. (take)','took','taked|taken'],['He ___ me a present. (give)','gave','gived|given'],['I ___ an email yesterday. (write)','wrote','writed|written'],['We ___ the train to York. (take)','took','taken|take'],['The film ___ at nine. (finish)','finished','finish|was finish'],['I ___ late and missed the bus. (get up)','got up','getted up|get up'],['They ___ three cakes! (eat)','ate','eated|eaten']],
o:[['Он подарил мне книгу.','He gave me a book'],['Мы приехали в десять.','We arrived at ten'],['Она сделала много фотографий.','She took a lot of photos'],['Я поздно встал в воскресенье.','I got up late on Sunday'],['Мы убрали квартиру и посмотрели фильм.','We cleaned the flat and watched a film']],
tk:[['Tell me about your last birthday.','Расскажи о своём последнем дне рождения.','My friends came to my house. They gave me a camera. We ate cake and watched a film.'],['What did you buy last week?','Что ты купил на прошлой неделе?','I bought a new shirt and some food.']]},
u14:{w:`next year|в следующем году|I am going to move next year.
tonight|сегодня вечером|What are you going to do tonight?
in the future|в будущем|In the future people will live longer.
become|стать|She is going to become a doctor.
find|найти|You will find a good job.
save money|копить деньги|We are going to save money for a car.
pack|собирать вещи|I am going to pack my bag tonight.
suitcase|чемодан|My suitcase is very heavy.
book|бронировать|I will book a hotel.
weather forecast|прогноз погоды|The weather forecast is good.
hope|надеяться|I hope you will like it.
someday|когда-нибудь|I will visit Japan someday.`,
g:[['Look at the clouds! It ___ rain. (going to)','is going to || \'s going to','will going to|goes to'],['I think she ___ a great doctor. (be)','will be || \'ll be','is going|wills be'],['We ___ going to fly. We are going by train. (не собираемся)','aren\'t || are not','don\'t|won\'t'],['The phone is ringing. — I ___ answer it! (решил сейчас)','will || \'ll','am going|do'],['What ___ you going to do tonight?','are','do|will'],['I hope you ___ like the film.','will || \'ll','are|going to'],['It ___ snow tomorrow. (не будет)','won\'t || will not','isn\'t|doesn\'t']],
o:[['Что ты собираешься делать сегодня вечером?','What are you going to do tonight'],['Мы копим деньги на машину.','We are saving money for a car'],['Я надеюсь, тебе понравится.','I hope you will like it'],['Наверное, пойдёт дождь.','It will probably rain'],['Она собирается стать врачом.','She is going to become a doctor']],
tk:[['What are you going to do next weekend?','Что ты собираешься делать в следующие выходные?','I am going to visit my parents. We will probably cook something together.'],['How will your life change in five years?','Как изменится твоя жизнь через пять лет?','I think I will have a better job and I will speak English well.']]},
u15:{w:`young|молодой|She is younger than me.
heavy|тяжёлый|This bag is heavier than yours.
light|лёгкий; светлый|My new laptop is very light.
strong|сильный|He is the strongest man in the team.
easy|лёгкий, простой|English is easier than Chinese.
difficult|трудный|This exercise is more difficult.
safe|безопасный|This street is safer at night.
dangerous|опасный|It is the most dangerous road here.
popular|популярный|Football is the most popular sport.
modern|современный|The new office is more modern.
dirty|грязный|This river is dirtier than the lake.
the same|такой же, одинаковый|We have the same phone.`,
g:[['This bag is ___ than yours. (heavy)','heavier','more heavy|heavyer'],['It is the ___ road in the country. (dangerous)','most dangerous','dangerousest|more dangerous'],['English is ___ than Chinese. (easy)','easier','easyer|more easy'],['This is the ___ film of the year. (bad)','worst','baddest|worse'],['My house is ___ from the centre than yours. (far)','farther || further','farer|more far'],['She is the ___ student in the class. (good)','best','better|goodest'],['Today is ___ than yesterday. (hot)','hotter','hoter|more hot']],
o:[['Эта сумка тяжелее.','This bag is heavier'],['Английский легче китайского.','English is easier than Chinese'],['Футбол самый популярный спорт.','Football is the most popular sport'],['У нас одинаковые телефоны.','We have the same phone'],['Это самый опасный город.','This is the most dangerous city']],
tk:[['Compare two cities you know.','Сравни два города, которые ты знаешь.','Moscow is bigger and more expensive than Kazan. But Kazan is quieter and the food is better.'],['What is the most beautiful place in your country?','Какое самое красивое место в твоей стране?','I think it is Lake Baikal. It is the deepest lake in the world.']]},
u16:{w:`visited|посетил|I have visited five countries.
lost|потерял|I have lost my keys.
broken|сломал|She has broken her arm.
bought|купил|We have bought a new car.
won|выиграл|He has won a prize.
met|встретил|Have you ever met a famous person?
forgotten|забыл|I have forgotten his name.
ridden|ездил верхом|Have you ever ridden a horse?
flown|летал|She has never flown.
twice in my life|дважды в жизни|I have seen snow twice in my life.
famous|знаменитый|I have never met a famous person.
adventure|приключение|The trip was a real adventure.`,
g:[['I have ___ my keys. (lose)','lost','lose|losed'],['She has ___ her arm. (break)','broken','broke|breaked'],['Have you ever ___ a horse? (ride)','ridden','rode|rided'],['He ___ won a prize.','has','have|is'],['I ___ never flown.','have || \'ve','has|am'],['We have ___ a new car. (buy)','bought','buyed|buy'],['___ she ever been to Paris?','Has','Have|Did']],
o:[['Я потерял ключи.','I have lost my keys'],['Ты когда-нибудь ездил верхом?','Have you ever ridden a horse'],['Она никогда не летала.','She has never flown'],['Мы купили новую машину.','We have bought a new car'],['Я забыл его имя.','I have forgotten his name']],
tk:[['What is the most interesting place you have visited?','Какое самое интересное место ты посетил?','I have visited Istanbul twice. It is a wonderful city with great food.'],['What have you never done, but want to try?','Чего ты никогда не делал, но хочешь попробовать?','I have never ridden a horse, but I want to try it next summer.']]}
});
NEWU.push(
{after:'u13',id:'b1',lvl:'A2',ic:'🕵️',t:'Что было вчера?',s:'Past Simple: вопросы и отрицания с did',
th:`<p>В вопросе и отрицании прошлое показывает <b>did</b>, а глагол возвращается в <b>начальную форму</b>.</p>
<table><tr><td>+</td><td>She <b>went</b> home.</td></tr><tr><td>−</td><td>She <b>didn't go</b> home.</td></tr><tr><td>?</td><td><b>Did</b> she <b>go</b> home?</td></tr></table>
<p>С вопросительным словом: Where <b>did</b> you <b>go</b>? Why <b>did</b> he <b>call</b>?</p>
<p>Вопрос «кто?» — <b>без did</b>: Who <b>called</b>? — Кто звонил? What <b>happened</b>? — Что случилось?</p>
<p>С was / were did не нужен: <b>Were</b> you at home? (не Did you be)</p>
<p class="tip">💡 Порядок рассказа: <b>first</b> (сначала), <b>then</b> (потом), <b>after that</b> (после этого), <b>finally</b> (в конце).</p>`,
w:`first|сначала|First we had breakfast.
after that|после этого|After that we went to the museum.
finally|наконец, в конце|Finally we found the hotel.
left|ушёл, уехал|She left at eight.
heard|услышал|I heard a noise.
told|рассказал, сказал|He told me a story.
said|сказал|She said goodbye.
found|нашёл|I found ten pounds in the street.
thought|думал|I thought about you.
knew|знал|He knew the answer.
paid|заплатил|Who paid for dinner?
broke|сломал, разбил|He broke the window.
fell|упал|The child fell off the bike.
story|история, рассказ|That is a funny story.
happened|случилось|What happened yesterday?
police|полиция|They called the police.
key|ключ|Did you find the key?
wallet|бумажник|I lost my wallet on the bus.
anywhere|нигде, где-нибудь|I didn't go anywhere.
anybody|никого, кто-нибудь|We didn't see anybody.
late at night|поздно ночью|He came home late at night.
during|во время|I slept during the film.
until|до|We worked until nine.
truth|правда|Did she tell the truth?`,
g:[['___ you see him yesterday?','Did','Do|Were'],['She didn\'t ___ home. (go)','go','went|goes'],['Where ___ they go after that?','did','do|were'],['Who ___ the window? (break)','broke','did break|break'],['What ___ last night? (happen)','happened','did happen|happens'],['He ___ tell the truth. (не сказал)','didn\'t || did not','doesn\'t|wasn\'t'],['Did you ___ the key? (find)','find','found|finded'],['What time did she ___? (leave)','leave','left|leaved'],['I ___ see anybody there.','didn\'t || did not','don\'t|wasn\'t'],['___ you at home last night?','Were','Did|Was'],['Why did he ___ you? (call)','call','called|calls'],['We worked ___ nine o\'clock. (до)','until || till','for|during'],['Did they pay? — Yes, they ___.','did','paid|were'],['Who ___ for dinner? (pay)','paid','did pay|payed']],
o:[['Ты его вчера видел?','Did you see him yesterday'],['Что случилось?','What happened'],['Она не пошла домой.','She did not go home'],['Куда вы пошли потом?','Where did you go after that'],['Кто разбил окно?','Who broke the window'],['Я никого не видел.','I did not see anybody'],['Во сколько ты ушёл?','What time did you leave'],['Почему ты мне не позвонил?','Why did you not call me'],['Он рассказал нам смешную историю.','He told us a funny story'],['Мы никуда не ходили.','We did not go anywhere']],
tx:{t:'The open window',s:`Last Friday Mr Green came home late at night. | В прошлую пятницу мистер Грин пришёл домой поздно ночью.
He saw that the kitchen window was open. | Он увидел, что окно на кухне открыто.
He didn't remember about it and he thought: «Somebody is in my house!» | Он этого не помнил и подумал: «В моём доме кто-то есть!»
First he called the police. | Сначала он позвонил в полицию.
Then he took an umbrella and went into the kitchen. | Потом взял зонт и вошёл на кухню.
He heard a noise behind the door and a glass fell on the floor. | Он услышал шум за дверью, и на пол упал стакан.
Mr Green shouted: «Who is there?» | Мистер Грин крикнул: «Кто там?»
Nobody answered. | Никто не ответил.
After that he turned on the light. | После этого он включил свет.
A big white cat looked at him from the table. It had a fish in its mouth. | Со стола на него смотрела большая белая кошка. Во рту у неё была рыба.
When the police arrived, Mr Green gave them tea. | Когда приехала полиция, мистер Грин угостил их чаем.
He didn't have any fish for dinner that night. | Рыбы на ужин у него в тот вечер не было.`,
q:[['When did Mr Green come home?','late at night','in the morning|in the afternoon'],['What did he do first?','He called the police','He turned on the light|He took an umbrella'],['Who was in the kitchen?','a cat','a man|his wife'],['The window was closed.','F'],['What did the cat take?','a fish','a glass|an umbrella'],['The police came to his house.','T']]},
wr:['Расскажи небольшую историю из прошлого: что случилось, что ты сделал сначала, потом и в конце. 5–6 предложений.','Last summer I lost my wallet in the park. First I went back and looked for it. I didn\'t find it. Then I called the police. After that a young woman phoned me. She found my wallet under a tree. Finally I gave her some flowers.'],
tk:[['What did you do yesterday? Start with «First».','Что ты делал вчера? Начни с «First».','First I went to work. Then I met a friend. After that we had dinner. Finally I went home and slept.'],['Ask me three questions about my last holiday.','Задай мне три вопроса о моём отпуске.','Where did you go? What did you see? Did you like the food?'],['Have you ever lost something? What happened?','Ты что-нибудь терял? Что случилось?','Yes, I lost my phone last year. I left it in a taxi. The driver brought it back.']],
mu:['I didn\'t…  Did you…? (past simple negative and questions)','Who saw you? Who did you see?']},

{after:'b1',id:'b2',lvl:'A2',ic:'💪',t:'Тогда я умел',s:'could / couldn\'t, had to',
th:`<p><b>could</b> — прошедшее от can: умел, мог. Одинаково для всех: I / he / they <b>could</b>.</p>
<p class="ex">I <b>could</b> swim when I was five. — В пять лет я умел плавать.<br>She <b>couldn't</b> sleep last night. — Прошлой ночью она не могла уснуть.</p>
<p><b>had to</b> — пришлось, был должен (прошедшее от have to):</p>
<p class="ex">I <b>had to</b> work on Sunday. — Мне пришлось работать в воскресенье.<br>We <b>didn't have to</b> wait. — Нам не пришлось ждать.</p>
<p>Вопрос: <b>Could</b> you read at five? <b>Did</b> you <b>have to</b> pay?</p>
<p class="tip">💡 После could — глагол без to: could <b>swim</b>. После had — с to: had <b>to swim</b>.</p>`,
w:`couldn't|не мог|I couldn't find my glasses.
had to|пришлось|We had to take a taxi.
at the age of|в возрасте|She could read at the age of four.
climb|лазить, взбираться|My brother could climb any tree.
skate|кататься на коньках|I couldn't skate as a child.
ski|кататься на лыжах|We could ski all winter.
hear|слышать|I couldn't hear you.
see|видеть|We could see the sea from the window.
sleep well|хорошо спать|He couldn't sleep well.
carry|нести|The box was heavy, and I couldn't carry it.
reach|дотянуться, достичь|She couldn't reach the top shelf.
dark|темно|It was dark, and we couldn't see the road.
loud|громкий|The music was very loud.
ill|больной|I was ill and had to stay in bed.
medicine|лекарство|He had to take medicine.
exam|экзамен|We had to take an exam.
test|тест, проверка|The test was difficult.
grandparents|бабушка и дедушка|I had to help my grandparents.
whole|весь, целый|We had to wait the whole day.
luckily|к счастью|Luckily, we could get a ticket.
unfortunately|к сожалению|Unfortunately, I couldn't come.
repair|чинить|He could repair any car.
by myself|сам, один|I had to do it by myself.
return|вернуться, вернуть|We had to return home early.`,
g:[['I ___ swim when I was five. (умел)','could','can|could to'],['She ___ sleep last night. (не могла)','couldn\'t || could not','can\'t|didn\'t can'],['We ___ take a taxi, because there were no buses. (пришлось)','had to','must|have to'],['I could ___ the sea from my room. (see)','see','saw|to see'],['___ you read at the age of four?','Could','Did|Can'],['He was ill and had ___ in bed. (stay)','to stay','stay|stayed'],['We ___ have to wait. (не пришлось)','didn\'t || did not','hadn\'t|couldn\'t'],['It was dark and I couldn\'t ___ anything. (see)','see','saw|to see'],['Did you ___ pay for the ticket? (пришлось ли)','have to','had to|must'],['The music was loud, so I ___ hear you.','couldn\'t || could not','wasn\'t|hadn\'t'],['My grandfather could ___ any car. (repair)','repair','repaired|to repair'],['She ___ work on Sunday. (пришлось)','had to','has to|could'],['Could you ski as a child? — No, I ___.','couldn\'t || could not','didn\'t|wasn\'t'],['Why did you ___ to leave early?','have','had|has']],
o:[['В пять лет я умел читать.','I could read when I was five'],['Я не мог найти ключи.','I could not find my keys'],['Нам пришлось ждать весь день.','We had to wait the whole day'],['Он умел чинить машины.','He could repair cars'],['Ей пришлось работать в субботу.','She had to work on Saturday'],['Из окна мы видели море.','We could see the sea from the window'],['Тебе пришлось платить?','Did you have to pay'],['К сожалению, я не смог прийти.','Unfortunately I could not come'],['Мне не пришлось вставать рано.','I did not have to get up early'],['Я тебя не слышал.','I could not hear you']],
tx:{t:'Grandfather\'s winter',s:`When my grandfather was a boy, he lived in a small village in the north. | Когда мой дедушка был мальчиком, он жил в маленькой деревне на севере.
There wasn't a school there, so he had to walk five kilometres every morning. | Школы там не было, поэтому каждое утро ему приходилось идти пять километров.
In winter it was dark, and he couldn't see the road. | Зимой было темно, и он не видел дороги.
But he could ski very fast! | Зато он умел очень быстро ездить на лыжах!
At the age of six he could skate, climb trees and make a fire. | В шесть лет он умел кататься на коньках, лазить по деревьям и разводить костёр.
After school he had to help his parents with the animals. | После школы ему приходилось помогать родителям с животными.
He couldn't watch cartoons, because they didn't have a TV. | Он не мог смотреть мультфильмы, потому что телевизора не было.
In the evening his father could tell stories for hours. | Вечером его отец мог часами рассказывать истории.
Now my grandfather has a phone and a big TV. | Теперь у дедушки есть телефон и большой телевизор.
But he says: «Those were my best winters.» | Но он говорит: «Это были мои лучшие зимы».`,
q:[['How far was the school?','five kilometres','six kilometres|two kilometres'],['The boy couldn\'t ski.','F'],['What did he have to do after school?','help his parents','do homework|watch TV'],['Why couldn\'t he watch cartoons?','They didn\'t have a TV','He was busy|He didn\'t like them'],['His father told stories in the evening.','T'],['What could he do at the age of six?','skate','drive|read']]},
wr:['Что ты умел и чего не умел в детстве? Что тебе приходилось делать? 5 предложений с could / couldn\'t / had to.','When I was six, I could ride a bike and swim. I couldn\'t read very well. I had to go to bed at nine. I had to help my mother in the kitchen. I didn\'t have to cook.'],
tk:[['What could you do when you were seven?','Что ты умел в семь лет?','I could ride a bike and climb trees, but I couldn\'t swim.'],['What did you have to do at home when you were a child?','Что тебе приходилось делать дома в детстве?','I had to clean my room and walk the dog.'],['Tell me about a time when you couldn\'t sleep.','Расскажи, когда ты не мог уснуть.','Before my exam I couldn\'t sleep. I had to get up at six, and I was very tired.']],
mu:['can and could','have to / had to']},

{after:'u14',id:'b3',lvl:'A2',ic:'📅',t:'Договорённости',s:'Present Continuous о будущем, приглашения',
th:`<p>Если всё уже <b>договорено</b> (есть время, билет, встреча), о будущем говорят в Present Continuous:</p>
<p class="ex">I<b>'m meeting</b> Anna at six. — В шесть я встречаюсь с Анной.<br>We<b>'re flying</b> to Rome on Friday. — В пятницу мы летим в Рим.</p>
<table><tr><td>договорились</td><td>I'm seeing the doctor at two.</td></tr><tr><td>собираюсь</td><td>I'm going to read more.</td></tr><tr><td>решил сейчас, прогноз</td><td>I'll help you. It will rain.</td></tr></table>
<p><b>Пригласить</b>: Would you like <b>to come</b>? Do you want to…? How about <b>going</b> to the cinema? Let's meet at seven.</p>
<p><b>Отказаться вежливо</b>: I'd love to, but I'm working that day. Maybe another time.</p>
<p class="tip">💡 Обязательно добавляй время: без at six или on Friday фраза значит «сейчас».</p>`,
w:`invite|приглашать|They are inviting all their friends.
invitation|приглашение|Thank you for the invitation.
wedding|свадьба|We are going to a wedding on Saturday.
dentist|зубной врач|I am seeing the dentist at three.
flight|рейс, перелёт|Our flight is at seven.
leave for|уехать в|We are leaving for London tomorrow.
free|свободный|Are you free on Friday evening?
join|присоединиться|Would you like to join us?
another time|в другой раз|Sorry, maybe another time.
I'd love to|с удовольствием|I'd love to, thank you!
I'm afraid|к сожалению, боюсь|I'm afraid I am busy that day.
how about|как насчёт|How about going to the cinema?
arrange|договориться, организовать|Let's arrange a meeting.
calendar|календарь|I need to look at my calendar.
cancel|отменить|They are cancelling the concert.
picnic|пикник|We are having a picnic on Sunday.
theatre|театр|We are going to the theatre tonight.
pick up|забрать, заехать за|I am picking you up at six.
at noon|в полдень|They are arriving at noon.
the day after tomorrow|послезавтра|I am flying the day after tomorrow.
midnight|полночь|The party finishes at midnight.
barbecue|барбекю|We are having a barbecue in the garden.
relative|родственник|Our relatives are coming on Sunday.
guest room|гостевая комната|You can sleep in the guest room.`,
g:[['I ___ Anna at six tonight. (meet)','am meeting || \'m meeting','meets|will meeting'],['We ___ to Rome on Friday. (fly)','are flying || \'re flying','flying|flies'],['What ___ you doing on Saturday?','are','do|will'],['Would you like ___ with us? (come)','to come','come|coming'],['How about ___ to the cinema? (go)','going','go|to go'],['Let\'s ___ at seven. (meet)','meet','to meet|meeting'],['I\'m ___ I can\'t come. (к сожалению)','afraid','sorry of|sad'],['She ___ the dentist at three. (see)','is seeing || \'s seeing','sees to|seeing'],['___ you free tomorrow evening?','Are','Do|Will'],['They ___ arriving until noon. (не приезжают)','aren\'t || are not','don\'t|won\'t'],['Do you want ___ a coffee? (have)','to have','have|having'],['Who is picking you ___?','up','on|out'],['We are having a picnic ___ Sunday.','on','in|at'],['I\'d love ___, but I\'m busy.','to','it|that']],
o:[['В пятницу мы летим в Рим.','We are flying to Rome on Friday'],['Что ты делаешь в субботу?','What are you doing on Saturday'],['Хочешь пойти с нами?','Would you like to come with us'],['Как насчёт кино?','How about going to the cinema'],['Давай встретимся в семь.','Let\'s meet at seven'],['Завтра я встречаюсь с начальником.','I am meeting my boss tomorrow'],['Ты свободен послезавтра?','Are you free the day after tomorrow'],['Боюсь, я занят.','I am afraid I am busy'],['Они приезжают в полдень.','They are arriving at noon'],['Спасибо за приглашение.','Thank you for the invitation']],
tx:{t:'A busy week',s:`Hi Kate! It's Ben. Are you free this week? | Привет, Кейт! Это Бен. Ты свободна на этой неделе?
Hi Ben! Let me look at my calendar. It's a busy week. | Привет, Бен! Дай посмотрю в календарь. Неделя занятая.
On Monday I'm seeing the dentist, and on Tuesday I'm working late. | В понедельник я иду к зубному, а во вторник работаю допоздна.
How about Wednesday? Some friends are coming to my place for dinner. | А в среду? Ко мне на ужин придут друзья.
I'd love to, but my parents are arriving on Wednesday evening. | С удовольствием, но в среду вечером приезжают родители.
Are they staying long? | Они надолго?
No, they're leaving for Scotland on Friday morning. | Нет, в пятницу утром они уезжают в Шотландию.
Great. So are you doing anything on Friday evening? | Отлично. А в пятницу вечером ты что-нибудь делаешь?
No, I'm free! | Нет, я свободна!
Then let's go to the theatre. I have two tickets. | Тогда пойдём в театр. У меня два билета.
Perfect! What time are we meeting? | Отлично! Во сколько встречаемся?
I'm picking you up at half past six. | Я заеду за тобой в половине седьмого.`,
q:[['What is Kate doing on Monday?','seeing the dentist','working late|meeting her parents'],['Kate is free on Wednesday evening.','F'],['Where are her parents going on Friday?','to Scotland','to the theatre|home to London'],['What are Ben and Kate doing on Friday?','going to the theatre','having dinner with friends|working'],['What time is Ben picking her up?','6:30','7:30|6:00'],['Ben already has tickets.','T']]},
wr:['Напиши другу сообщение: расскажи о планах на неделю и пригласи его куда-нибудь. 5 предложений.','Hi Alex! This week I\'m working until Thursday. On Friday I\'m meeting my brother. Are you free on Saturday? We are having a barbecue in the garden. Would you like to come?'],
tk:[['What are you doing next week?','Что ты делаешь на следующей неделе?','On Monday I\'m seeing a client. On Wednesday I\'m playing football. On Saturday my relatives are coming.'],['Invite me to your party.','Пригласи меня на вечеринку.','We\'re having a party on Saturday at seven. Would you like to come?'],['I invite you to the cinema tonight, but you are busy. Answer politely.','Я зову тебя в кино, но ты занят. Откажись вежливо.','I\'d love to, but I\'m working tonight. Maybe another time.']],
mu:['What are you doing tomorrow? (present continuous for the future)','Would you like…? How about…?']},

{after:'b3',id:'b4',lvl:'A2',ic:'🎯',t:'Чего и зачем',s:'want to, need to, to buy (чтобы), чтобы + to',
th:`<p>После этих глаголов ставим <b>to + глагол</b>: want, need, hope, plan, decide, learn, try, forget, would like.</p>
<p class="ex">I <b>want to sleep</b>. — Я хочу спать.<br>She <b>decided to leave</b>. — Она решила уйти.</p>
<p><b>Зачем?</b> По-русски «чтобы», по-английски просто <b>to</b>:</p>
<p class="ex">I went to the shop <b>to buy</b> milk. — Я пошёл в магазин купить молока.</p>
<p>С существительным — <b>for</b>: I went to the shop <b>for milk</b>.</p>
<p><b>Хочу, чтобы кто-то…</b>: I want <b>you to help</b> me. — Я хочу, чтобы ты мне помог.</p>
<p class="tip">💡 Не for to buy и не I want that you help — таких конструкций в английском нет.</p>`,
w:`decide|решать|We decided to stay at home.
try|пытаться|I tried to open the door.
forget|забывать|Don't forget to call me.
agree|соглашаться|She agreed to help us.
offer|предлагать|He offered to pay.
promise|обещать|You promised to come.
would prefer|предпочёл бы|I would prefer to stay here.
improve|улучшать|I want to improve my English.
earn|зарабатывать|He wants to earn more money.
get a job|получить работу|She wants to get a job in a bank.
lose weight|похудеть|He is trying to lose weight.
keep fit|быть в форме|I run to keep fit.
relax|отдыхать|We went to the sea to relax.
prepare|готовиться, готовить|I need time to prepare.
check|проверять|I opened my email to check the address.
explain|объяснять|I want you to explain this.
goal|цель|My goal is to speak English well.
dream|мечта; мечтать|Her dream is to see Japan.
abroad|за границей|He wants to live abroad.
course|курс|I am taking a course to learn Spanish.
university|университет|She plans to go to university.
in order to|для того чтобы|I got up early in order to catch the train.
turn off|выключать|Don't forget to turn off the light.
library|библиотека|I went to the library to read.`,
g:[['I want ___ more money. (earn)','to earn','earn|earning'],['She went to the shop ___ bread. (купить)','to buy','for buy|buying'],['I went to the shop ___ milk. (за молоком)','for','to|of'],['Don\'t forget ___ me. (call)','to call','call|calling'],['I want you ___ me. (help)','to help','help|helping'],['We decided ___ at home. (stay)','to stay','stay|staying'],['He promised not ___ late. (be)','to be','be|being'],['My dream is ___ Japan. (see)','to see','see|for see'],['I need ___ to the bank. (go)','to go','go|going'],['She offered ___ for dinner. (pay)','to pay','pay|paying'],['What do you want me ___? (do)','to do','do|doing'],['He runs every day ___ fit. (keep)','to keep','for keep|keeping'],['I tried ___ the window. (open)','to open','open|opened'],['She would ___ to go by car. (предпочла бы)','prefer || like','want|prefers']],
o:[['Я хочу улучшить свой английский.','I want to improve my English'],['Я пошёл в магазин купить хлеба.','I went to the shop to buy bread'],['Не забудь мне позвонить.','Do not forget to call me'],['Я хочу, чтобы ты мне помог.','I want you to help me'],['Мы решили остаться дома.','We decided to stay at home'],['Она обещала прийти.','She promised to come'],['Мне нужно проверить почту.','I need to check my email'],['Его мечта жить за границей.','His dream is to live abroad'],['Я бегаю, чтобы быть в форме.','I run to keep fit'],['Что ты хочешь, чтобы я сделал?','What do you want me to do']],
tx:{t:'Three goals',s:`Every January my friends and I choose three goals for the year. | Каждый январь мы с друзьями выбираем три цели на год.
This year my first goal is to improve my English. | В этом году моя первая цель — подтянуть английский.
I want to work abroad, so I need to speak better. | Я хочу работать за границей, поэтому мне нужно лучше говорить.
I decided to study for thirty minutes every day. | Я решил заниматься по тридцать минут каждый день.
My second goal is to keep fit. | Вторая цель — быть в форме.
I bought a bike to go to work without a car. | Я купил велосипед, чтобы ездить на работу без машины.
My third goal is to call my parents more often. | Третья цель — чаще звонить родителям.
Sometimes I forget to do it, and my mother gets sad. | Иногда я забываю, и мама расстраивается.
My friend Dan only has one goal. | У моего друга Дэна только одна цель.
He wants to learn to cook, because his wife wants him to make dinner twice a week. | Он хочет научиться готовить, потому что жена хочет, чтобы он готовил ужин дважды в неделю.
Last week he tried to make a cake. | На прошлой неделе он попробовал испечь торт.
We had to open all the windows to breathe! | Нам пришлось открыть все окна, чтобы дышать!`,
q:[['Why does he want to improve his English?','to work abroad','to go to university|to read books'],['Why did he buy a bike?','to go to work','for his son|to sell it'],['He studies English for an hour every day.','F'],['Who gets sad sometimes?','his mother','his wife|Dan'],['What does Dan\'s wife want?','She wants him to cook','She wants him to run|She wants a cake'],['Dan\'s cake was a great success.','F']]},
wr:['Напиши о трёх своих целях и о том, что ты делаешь, чтобы их достичь. Используй want to, need to, decided to, to + глагол.','I want to improve my English to travel more. I decided to study every evening. I also want to keep fit, so I go to the gym. I need to save money to buy a car. My dream is to see Japan.'],
tk:[['Why are you learning English? What is your goal?','Зачем ты учишь английский? Какая у тебя цель?','I\'m learning English to pass an exam. I want to study abroad.'],['What did you decide to change in your life this year?','Что ты решил изменить в жизни в этом году?','I decided to sleep more and to eat less sugar.'],['Why do people go to the gym?','Зачем люди ходят в спортзал?','They go there to keep fit, to lose weight or to relax after work.']],
mu:['to… (I want to do) and -ing','I want you to…  I told you to…','I went to the shop to…']},

{after:'b4',id:'b5',lvl:'A2',ic:'⚖️',t:'Мало, много, слишком',s:'a few / a little, too / enough, a lot of',
th:`<table><tr><td></td><td>можно посчитать</td><td>нельзя посчитать</td></tr><tr><td>много</td><td><b>many</b> cars, a lot of cars</td><td><b>much</b> money, a lot of money</td></tr><tr><td>немного, но есть</td><td><b>a few</b> cars</td><td><b>a little</b> money</td></tr><tr><td>мало, не хватает</td><td><b>few</b> cars</td><td><b>little</b> money</td></tr></table>
<p><b>too</b> — слишком (это плохо): too expensive, <b>too much</b> sugar, <b>too many</b> people.</p>
<p><b>enough</b> — достаточно. С существительным стоит <b>перед</b>: enough time. С прилагательным — <b>после</b>: warm <b>enough</b>.</p>
<p class="ex">The soup isn't hot <b>enough</b>. — Суп недостаточно горячий.<br>It's <b>too</b> cold <b>to</b> swim. — Слишком холодно, чтобы купаться.</p>
<p class="tip">💡 very — очень, too — слишком. The coat is very nice, but it's too expensive.</p>`,
w:`a few|несколько|I have a few questions.
too|слишком|This coat is too expensive.
enough|достаточно|We have enough food.
too much|слишком много (неисчисл.)|You drink too much coffee.
too many|слишком много (исчисл.)|There are too many cars.
kilo|килограмм|I need a kilo of apples.
packet|пачка|Buy a packet of tea, please.
can|банка (жестяная)|He drank a can of cola.
pepper|перец|Add a little pepper.
onion|лук|We need a few onions.
carrot|морковь|There are three carrots in the fridge.
oil|масло растительное|Add some oil.
flour|мука|We don't have enough flour.
recipe|рецепт|This recipe is very easy.
add|добавлять|Add two eggs.
mix|смешивать|Mix the butter and sugar.
fresh|свежий|The fish is not fresh enough.
spicy|острый|The soup is too spicy for me.
sour|кислый|These apples are too sour.
tasty|вкусный|Your cake is very tasty.
plate|тарелка|There are a few plates on the table.
traffic|движение на дорогах|There is too much traffic in the city.
noisy|шумный|The café was too noisy.
portion|порция|The portions were very small.`,
g:[['I have ___ friends in London. (несколько)','a few','a little|much'],['Add ___ oil. (немного)','a little || some','a few|many'],['There are too ___ cars here.','many','much|lot'],['You drink too ___ coffee.','much','many|few'],['The tea isn\'t hot ___.','enough','too|very'],['We don\'t have ___ time.','enough || much','many|too'],['This coat is ___ expensive. (слишком)','too','enough|much'],['It\'s too cold ___ swim.','to','for|that'],['How ___ flour do we need?','much','many|few'],['I\'m not tall ___ to reach it.','enough','too|much'],['We need ___ eggs. (несколько)','a few || some','a little|much'],['There is too ___ noise in this café.','much','many|lot'],['He has a lot ___ money.','of','from|—'],['Is the box ___ heavy for you? (слишком)','too','enough|many']],
o:[['У меня есть несколько вопросов.','I have a few questions'],['Ты пьёшь слишком много кофе.','You drink too much coffee'],['У нас достаточно еды.','We have enough food'],['Это пальто слишком дорогое.','This coat is too expensive'],['Слишком холодно, чтобы плавать.','It is too cold to swim'],['Здесь слишком много машин.','There are too many cars here'],['Добавь немного соли.','Add a little salt'],['Чай недостаточно горячий.','The tea is not hot enough'],['Суп слишком острый для меня.','The soup is too spicy for me'],['Сколько муки нам нужно?','How much flour do we need']],
tx:{t:'Dinner for ten',s:`On Saturday ten people were coming to dinner, and I decided to make a big fish pie. | В субботу к ужину должны были прийти десять человек, и я решил сделать большой рыбный пирог.
I found a recipe and opened the fridge. | Я нашёл рецепт и открыл холодильник.
There was a little butter and a few carrots, but there wasn't enough fish. | Там было немного масла и несколько морковок, но рыбы не хватало.
I went to the supermarket. There were too many people there! | Я пошёл в супермаркет. Там было слишком много людей!
I bought two kilos of fish, some onions and a packet of flour. | Я купил два кило рыбы, лук и пачку муки.
At home I mixed everything and added salt. | Дома я всё смешал и добавил соль.
Then I tried it. It was too salty! | Потом попробовал. Слишком солёно!
I added a little sugar, and it got worse. | Я добавил немного сахара, и стало ещё хуже.
There wasn't enough time to start again. | Начинать заново не было времени.
So I phoned a restaurant and ordered ten pizzas. | Поэтому я позвонил в ресторан и заказал десять пицц.
My friends were happy. «Your recipe is very good», they said. | Друзья были довольны. «Очень хороший рецепт», — сказали они.`,
q:[['How many people were coming?','ten','two|twelve'],['There was enough fish in the fridge.','F'],['What was wrong with the pie?','It was too salty','It was too hot|It was too small'],['What did he add to make it better?','sugar','flour|butter'],['What did they eat?','pizza','fish pie|soup'],['The supermarket was crowded.','T']]},
wr:['Опиши рецепт простого блюда, которое ты умеешь готовить. Используй a little, a few, enough, too.','This is my recipe for soup. You need a few potatoes, two carrots and an onion. Add a little salt and oil. Don\'t add too much pepper. Cook it for thirty minutes. This is enough for four people.'],
tk:[['What do you eat too much of? What don\'t you eat enough of?','Чего ты ешь слишком много, а чего недостаточно?','I eat too much bread and I don\'t eat enough vegetables.'],['Are there any problems in your city? Use «too many» and «too much».','Какие проблемы есть в твоём городе?','There are too many cars, and there is too much noise in the centre.'],['Tell me how to make your favourite dish.','Расскажи, как приготовить твоё любимое блюдо.','Take a few eggs, a little milk and some cheese. Mix them and cook for five minutes.']],
mu:['(a) little / (a) few','too much / too many','enough']},

{after:'u15',id:'b6',lvl:'A2',ic:'🏃',t:'Как ты это делаешь',s:'наречия quickly / well; as … as, less',
th:`<p>Прилагательное говорит, <b>какой</b>: He is a <b>careful</b> driver. Наречие — <b>как</b>: He drives <b>carefully</b>.</p>
<p>Обычно + <b>ly</b>: slow → slowly, easy → eas<b>ily</b>. Исключения: good → <b>well</b>, fast → <b>fast</b>, hard → <b>hard</b>, late → <b>late</b>.</p>
<p><b>as … as</b> — такой же, как: She is <b>as tall as</b> me. <b>not as … as</b> — не такой, как: Tea is<b>n't as</b> strong <b>as</b> coffee.</p>
<p><b>less</b> — менее: The bus is <b>less</b> comfortable than the train. Сравнение наречий: He works <b>harder</b> / <b>more carefully</b> than me. Best — лучше всех: She sings <b>best</b>.</p>
<p class="tip">💡 hardly — это не «тяжело», а «едва». «Много работать» — work <b>hard</b>.</p>`,
w:`quickly|быстро|She quickly finished her tea.
carefully|осторожно, внимательно|Read the text carefully.
easily|легко|He easily passed the test.
quietly|тихо|They talked quietly.
loudly|громко|Don't speak so loudly.
hard|усердно, сильно|She works very hard.
beautifully|красиво|He plays the piano beautifully.
politely|вежливо|She answered politely.
perfectly|идеально|He speaks French perfectly.
careless|невнимательный|It was a careless mistake.
less|меньше, менее|This phone is less expensive.
as|такой же, как|My bag is as big as yours.
clever|умный|She is as clever as her sister.
lazy|ленивый|My cat is very lazy.
polite|вежливый|The waiter was polite.
confident|уверенный|He is more confident now.
driver's licence|водительские права|He got his driver's licence last year.
accent|акцент|She has a French accent.
practise|практиковаться|I practise every day.
mistake|ошибка|I made two mistakes.
lesson|урок|The lesson was easy.
run away|убежать|The cat quickly ran away.
suddenly|внезапно|The car stopped suddenly.
team|команда|Our team played badly.`,
g:[['She speaks English very ___. (good)','well','good|goodly'],['He drives very ___. (careful)','carefully','careful|carefuly'],['They work very ___. (много, усердно)','hard','hardly|harder'],['My brother is ___ tall as me.','as','so|than'],['Tea isn\'t as strong ___ coffee.','as','than|like'],['He ran ___. (fast)','fast','fastly|faster than'],['This phone is ___ expensive than that one. (менее)','less','fewer|not'],['She passed the test ___. (easy)','easily','easy|easyly'],['He is a ___ driver. (careful)','careful','carefully|care'],['Speak more ___, please. (slow)','slowly','slow|slower'],['Our team played very ___. (bad)','badly','bad|worse than'],['She sings ___ than me. (good)','better','gooder|more well'],['The baby is sleeping ___. (quiet)','quietly','quiet|quite'],['I arrived ___. (late)','late','lately|latly']],
o:[['Она хорошо говорит по-английски.','She speaks English well'],['Он водит очень осторожно.','He drives very carefully'],['Моя сестра такая же высокая, как я.','My sister is as tall as me'],['Они много работают.','They work hard'],['Говорите медленнее, пожалуйста.','Speak more slowly please'],['Чай не такой крепкий, как кофе.','Tea is not as strong as coffee'],['Прочитай текст внимательно.','Read the text carefully'],['Он бегает быстрее меня.','He runs faster than me'],['Я легко сдал экзамен.','I passed the exam easily'],['Этот отель менее дорогой.','This hotel is less expensive']],
tx:{t:'The driving test',s:`My twin sister Rita and I took our driving test on the same day. | Мы с моей сестрой-близнецом Ритой сдавали на права в один день.
Rita is as old as me, but we are very different. | Рите столько же лет, сколько мне, но мы очень разные.
She does everything quickly, and I do everything slowly and carefully. | Она всё делает быстро, а я медленно и осторожно.
Rita went first. She drove fast and talked loudly all the time. | Рита поехала первой. Она ехала быстро и всё время громко говорила.
She parked perfectly, but she didn't stop at the traffic lights. | Она идеально припарковалась, но не остановилась на светофоре.
Then it was my turn. | Потом настала моя очередь.
I drove so slowly that a man on a bike easily passed me. | Я ехал так медленно, что меня легко обогнал мужчина на велосипеде.
The teacher looked at me politely and said: «You can go a little faster.» | Инструктор вежливо посмотрел на меня и сказал: «Можно чуть быстрее».
In the end I passed and Rita didn't. | В итоге я сдал, а Рита нет.
«You don't drive better than me!» she said angrily. | «Ты водишь не лучше меня!» — сердито сказала она.
«No», I answered quietly, «but I drive more carefully.» | «Нет, — тихо ответил я, — но я вожу аккуратнее».`,
q:[['Rita is older than her brother.','F'],['How did Rita drive?','fast','slowly|quietly'],['What was Rita\'s mistake?','She didn\'t stop at the lights','She parked badly|She drove too slowly'],['Who passed him easily?','a man on a bike','Rita|the teacher'],['Who passed the test?','the brother','Rita|both of them'],['The teacher was polite.','T']]},
wr:['Сравни себя и друга: как вы работаете, говорите, водите, учитесь. Используй наречия и as … as. 5 предложений.','My friend Max is as old as me, but we are different. He works quickly, and I work more carefully. He speaks English better than me. I cook well, but he cooks badly. He isn\'t as patient as me.'],
tk:[['What do you do well and what do you do badly?','Что ты делаешь хорошо, а что плохо?','I cook well, but I sing very badly.'],['Who works harder: you or your best friend?','Кто больше работает: ты или твой лучший друг?','My friend works harder than me. He often works at weekends.'],['Compare learning English with learning to drive.','Сравни изучение английского и вождение.','Learning to drive isn\'t as difficult as learning English, because it is faster.']],
mu:['adjectives and adverbs (quick / quickly)','not as … as']},

{after:'b6',id:'b7',lvl:'A2',ic:'📰',t:'a, the или ничего',s:'артикли a / an, the, без артикля',
th:`<p><b>a / an</b> — один какой-то, впервые: I saw <b>a</b> dog.</p>
<p><b>the</b> — тот самый, понятно какой: <b>The</b> dog was big. Close <b>the</b> door.</p>
<p><b>Без артикля</b> — вообще, во множественном или неисчисляемом: I love <b>dogs</b>. <b>Coffee</b> is expensive.</p>
<table><tr><td><b>the</b></td><td>the sun, the sea, the centre, the USA, the best, the first, play the piano</td></tr><tr><td><b>без</b></td><td>страны и города (Spain, Rome), языки, еда (have lunch), go to work / bed / school, at home, by bus, play football</td></tr><tr><td><b>a / an</b></td><td>профессии (a doctor), a cup of, once a week, What a nice day!</td></tr></table>
<p class="tip">💡 Проверка: можешь сказать «этот самый»? — the. «Какой-то один»? — a. «Вообще любые»? — ничего.</p>`,
w:`sun|солнце|The sun is very hot today.
moon|луна|The moon is beautiful tonight.
sky|небо|The sky is blue.
world|мир|She travelled round the world.
centre|центр|We live in the centre.
village|деревня|He lives in a small village.
mountain|гора|We climbed a high mountain.
river|река|The river is near the house.
island|остров|They live on an island.
forest|лес|There is a forest behind the village.
hill|холм|The house is on a hill.
capital|столица|Rome is the capital of Italy.
bridge|мост|There is an old bridge over the river.
tourist|турист|A lot of tourists visit the village.
guide|экскурсовод|Our guide was very funny.
castle|замок|There is a castle on the hill.
view|вид|The view was wonderful.
top|вершина, верх|We had lunch at the top of the mountain.
end|конец|It is at the end of the street.
middle|середина|There is a lake in the middle of the park.
lake|озеро|The lake is very deep.
deep|глубокий|The river is not deep.
high|высокий|This is the highest mountain in Europe.
abroad|за границу|We go abroad once a year.`,
g:[['I saw a dog in the street. ___ dog was very big.','The','A|—'],['___ sun is very hot today.','The','A|—'],['Rome is ___ capital of Italy.','the','a|—'],['She is ___ engineer.','an','the|—'],['He plays ___ guitar.','the','a|—'],['Close ___ window, please.','the','a|—'],['We go to the sea once ___ year.','a','the|—'],['What ___ nice day!','a','the|—'],['This is ___ best hotel in the city.','the','a|—'],['We live in ___ small village.','a','the|—'],['There is a lake in ___ middle of the park.','the','a|—'],['They live on ___ island.','an','a|the'],['I\'m going to ___. (ложусь спать)','bed','the bed|a bed'],['She lives in ___ USA.','the','a|—']],
o:[['Солнце сегодня очень жаркое.','The sun is very hot today'],['Рим столица Италии.','Rome is the capital of Italy'],['Она играет на пианино.','She plays the piano'],['Он живёт в маленькой деревне.','He lives in a small village'],['Я люблю собак.','I love dogs'],['Закрой дверь, пожалуйста.','Close the door please'],['Это самая высокая гора в Европе.','This is the highest mountain in Europe'],['Мы обедаем дома.','We have lunch at home'],['Какой хороший день!','What a nice day'],['Замок стоит на холме.','The castle is on a hill']],
tx:{t:'The castle on the hill',s:`Last summer we stayed in a small village in Scotland. | Прошлым летом мы жили в маленькой деревне в Шотландии.
The village was near a lake, and there was an old castle on a hill. | Деревня была у озера, а на холме стоял старый замок.
On the first day we decided to visit the castle. | В первый же день мы решили посетить замок.
The guide was a man with a long white beard. | Экскурсоводом был мужчина с длинной белой бородой.
He told us a story about a king and a ghost. | Он рассказал нам историю о короле и призраке.
«The ghost plays the piano at night», he said. | «По ночам призрак играет на пианино», — сказал он.
We laughed, because we don't believe in ghosts. | Мы засмеялись, потому что не верим в призраков.
From the top of the castle the view was wonderful. | С вершины замка открывался чудесный вид.
That night we heard music from the hill. | Той ночью мы услышали музыку с холма.
In the morning we asked the owner of the hotel about it. | Утром мы спросили об этом хозяина отеля.
«Oh, that is my brother», she said. «He is a guide and he can't sleep.» | «А, это мой брат, — сказала она. — Он экскурсовод и не может уснуть».`,
q:[['Where was the village?','near a lake','on an island|near the sea'],['What was the guide\'s story about?','a king and a ghost','a lake|a piano player'],['They believe in ghosts.','F'],['What did they hear at night?','music','a story|the wind'],['Who played the piano?','the guide','the ghost|the hotel owner'],['The view from the castle was beautiful.','T']]},
wr:['Опиши место, где ты отдыхал: что там было, что вы делали. Следи за a / the. 5–6 предложений.','Last year we stayed in a small town near the sea. There was an old church in the centre. The church was very beautiful. We had breakfast in a café every day. The best thing was the view from the hill.'],
tk:[['Describe a place in your country for tourists.','Опиши место в твоей стране для туристов.','There is a beautiful lake in the mountains. The lake is very deep, and the water is cold and clean.'],['Do you prefer the sea or the mountains? Why?','Ты предпочитаешь море или горы? Почему?','I prefer the mountains, because the air is fresh and there are fewer people.'],['What is the first thing you do in a new city?','Что ты первым делом делаешь в новом городе?','I go to the centre, find a café and buy a map.']],
mu:['a/an and the','the … (the sun, the best)','go to work / go home / go to the cinema','I like music, I hate exams']},

{after:'b7',id:'b8',lvl:'A2',ic:'🔎',t:'Кто-то и ничего',s:'somebody, anything, nowhere, everything',
th:`<table><tr><td></td><td>человек</td><td>вещь</td><td>место</td></tr><tr><td><b>some</b> (+)</td><td>somebody</td><td>something</td><td>somewhere</td></tr><tr><td><b>any</b> (− ?)</td><td>anybody</td><td>anything</td><td>anywhere</td></tr><tr><td><b>no</b></td><td>nobody</td><td>nothing</td><td>nowhere</td></tr><tr><td><b>every</b></td><td>everybody</td><td>everything</td><td>everywhere</td></tr></table>
<p>Вместо -body можно говорить -one: someone = somebody.</p>
<p><b>Одно отрицание</b>: I didn't see <b>anybody</b>. = I saw <b>nobody</b>. (не I didn't see nobody)</p>
<p>Глагол после них — как с he / she: <b>Everybody is</b> here. <b>Nobody knows</b>.</p>
<p>Прилагательное — <b>после</b>: something <b>new</b>, somewhere <b>warm</b>.</p>
<p class="tip">💡 Предлагая, говорим some: Would you like <b>something</b> to drink?</p>`,
w:`somebody|кто-то|Somebody is at the door.
something|что-то|I want something to eat.
somewhere|где-то, куда-то|My glasses are somewhere here.
anything|что-нибудь, ничего|I didn't buy anything.
nobody|никто|Nobody was at home.
nothing|ничего|There is nothing in the fridge.
nowhere|нигде, никуда|There is nowhere to sit.
everybody|все|Everybody likes her.
everything|всё|Everything is ready.
everywhere|везде|I looked everywhere.
knock|стучать|Somebody knocked at the door.
ring|звонить|The phone rang, but nobody answered.
strange|странный|I heard something strange.
wrong|неправильный, не так|Is anything wrong?
secret|секрет|Nobody knows my secret.
hide|прятать|She hid the letter somewhere.
letter|письмо|There is a letter for you.
surprise|сюрприз|We have a surprise for everybody.
important|важный|I have something important to tell you.
except|кроме|Everybody came except Tom.
else|ещё|Do you want anything else?
nice to meet|приятно познакомиться|It was nice to meet everybody.
leave|оставлять|Don't leave anything on the bus.
belong|принадлежать|This bag doesn't belong to anybody.`,
g:[['___ is at the door. (кто-то)','Somebody || Someone','Anybody|Something'],['I didn\'t see ___ there. (никого)','anybody || anyone','nobody|somebody'],['There is ___ in the fridge. It\'s empty.','nothing','anything|nobody'],['___ likes her. (все)','Everybody || Everyone','Everything|Anybody'],['Is ___ wrong?','anything || something','anybody|nothing'],['Nobody ___ the answer. (know)','knows','know|doesn\'t know'],['Everything ___ ready.','is','are|be'],['I want ___ to eat. (что-нибудь)','something','anybody|somewhere'],['I looked ___, but I couldn\'t find it. (везде)','everywhere','nowhere|somewhere'],['Let\'s go ___ warm. (куда-нибудь)','somewhere','nowhere|something'],['I said ___. (ничего)','nothing','anything|nobody'],['Would you like ___ to drink?','something || anything','somebody|nothing'],['Did ___ call me? (кто-нибудь)','anybody || anyone || somebody || someone','nobody|anything'],['Everybody came ___ Tom. (кроме)','except','without|also']],
o:[['Кто-то стоит у двери.','Somebody is at the door'],['Я ничего не купил.','I did not buy anything'],['Никто не знает.','Nobody knows'],['Всё готово.','Everything is ready'],['Я везде искал.','I looked everywhere'],['Хочешь что-нибудь поесть?','Would you like something to eat'],['Дома никого не было.','Nobody was at home'],['Мне нужно сказать тебе кое-что важное.','I have something important to tell you'],['Мы никуда не ходили.','We did not go anywhere'],['Все здесь, кроме Тома.','Everybody is here except Tom']],
tx:{t:'An empty office',s:`Yesterday Laura came to work at nine, but something was strange. | Вчера Лора пришла на работу в девять, но что-то было не так.
There was nobody in the office. | В офисе никого не было.
She looked everywhere: in the kitchen, in the meeting room, even in the garage. | Она посмотрела везде: на кухне, в переговорной, даже в гараже.
There wasn't anybody anywhere. | Нигде никого не было.
She tried to phone her boss, but nobody answered. | Она попробовала позвонить начальнику, но никто не ответил.
«Maybe everybody is ill», she thought. | «Может, все заболели», — подумала она.
Then she heard something behind the door. | Потом она услышала что-то за дверью.
Somebody was laughing quietly. | Кто-то тихо смеялся.
Laura opened the door, and everybody shouted: «Surprise!» | Лора открыла дверь, и все закричали: «Сюрприз!»
There was a cake with her name on it, and there were flowers everywhere. | Там был торт с её именем, а повсюду цветы.
«But my birthday is next month!» said Laura. | «Но мой день рождения через месяц!» — сказала Лора.
Nobody said anything for a minute. | Минуту никто ничего не говорил.
«Well», said the boss, «then nothing can stop us next month too.» | «Ну что ж, — сказал начальник, — значит, и через месяц нас ничто не остановит».`,
q:[['What was strange?','The office was empty','The door was closed|The boss was angry'],['Who answered the phone?','nobody','her boss|her colleague'],['What did Laura hear behind the door?','somebody laughing','music|a phone'],['It was Laura\'s birthday yesterday.','F'],['What was everywhere in the room?','flowers','cakes|letters'],['Laura looked in the garage too.','T']]},
wr:['Опиши странный или смешной случай: кто-то пришёл, что-то пропало, никого не было… 5–6 предложений.','Last week somebody knocked at my door at night. I opened it, but nobody was there. Then I saw something on the floor. It was a small box. There was a cake in it. Everything was clear: it was my birthday!'],
tk:[['Tell me something interesting about yourself.','Расскажи что-нибудь интересное о себе.','Something interesting about me: I can speak three languages and I play chess.'],['Would you like to live somewhere else? Where?','Ты хотел бы жить где-нибудь ещё? Где?','Yes, I would like to live somewhere warm, near the sea.'],['What does everybody in your family like doing?','Что любят делать все в твоей семье?','Everybody in my family likes cooking. Nobody likes cleaning the kitchen!']],
mu:['somebody / anything / nowhere etc.','every and all; everybody, everything']}
);
