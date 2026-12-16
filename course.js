/* Программа курса English A1 → A2.
   Последовательность тем — как в стандартных учебниках уровня A1–A2 (CEFR): to be → артикли → притяжательные
   → this/these → время → Present Simple → исчисляемые → there is → can → Present Continuous → Past → будущее
   → сравнения → Present Perfect. Тексты и упражнения авторские.
   Формат юнита:
     w: "english|перевод|пример"   (строки)
     g: [предложение с ___, правильный ответ, "неверный1|неверный2"]
     o: [русская фраза, английский перевод]  — собрать из слов / написать
   Чтобы добавить юнит — допиши объект в конец массива COURSE. Прогресс пользователя не пострадает. */
const COURSE = [
{id:'u1',lvl:'A1',ic:'👋',t:'Привет!',s:'to be: am / is / are',
th:`<p>Глагол <b>to be</b> (быть) в настоящем времени имеет три формы. В русском его часто пропускают («Я студент»), в английском — <b>никогда</b>.</p>
<table><tr><td>I</td><td><b>am</b></td><td>I'm</td></tr><tr><td>he / she / it</td><td><b>is</b></td><td>he's, she's, it's</td></tr><tr><td>you / we / they</td><td><b>are</b></td><td>you're, we're, they're</td></tr></table>
<p class="ex">I <b>am</b> a student. — Я студент.<br>She <b>is</b> from London. — Она из Лондона.<br>We <b>are</b> fine. — У нас всё хорошо.</p>
<p class="tip">💡 Существительное во множественном числе = they: Tom and Kate <b>are</b> students.</p>`,
w:`hello|привет|Hello, my name is Anna.
name|имя|What is your name?
I|я|I am Tom.
you|ты, вы|You are very kind.
he|он|He is my friend.
she|она|She is a teacher.
we|мы|We are from Tashkent.
they|они|They are students.
student|студент|I am a student.
teacher|учитель|My teacher is very good.
from|из|Where are you from?
fine|хорошо, в порядке|I am fine, thank you.`,
g:[['I ___ a student.','am','is|are'],['She ___ from London.','is','am|are'],['They ___ my friends.','are','is|am'],['We ___ fine, thanks.','are','is|am'],['He ___ a teacher.','is','are|am'],['You ___ very kind.','are','is|am'],['My name ___ Anna.','is','am|are'],['It ___ cold today.','is','are|am'],['I ___ from Uzbekistan.','am','is|are'],['Tom and Kate ___ students.','are','is|am']],
o:[['Я студент.','I am a student'],['Она учитель.','She is a teacher'],['Мы из Ташкента.','We are from Tashkent'],['Меня зовут Анна.','My name is Anna'],['Как дела?','How are you']]},

{id:'u2',lvl:'A1',ic:'💼',t:'Профессии',s:'a / an, отрицание и вопрос с to be',
th:`<p><b>a / an</b> ставим перед одним предметом или человеком, когда называем профессию: She is <b>a</b> doctor.</p>
<p><b>an</b> — перед гласным <i>звуком</i>: <b>an</b> engineer, <b>an</b> old car, но <b>a</b> university.</p>
<p><b>Отрицание</b>: добавляем <b>not</b> после am/is/are.</p>
<table><tr><td>I am not</td><td>I'm not</td></tr><tr><td>he is not</td><td>he isn't</td></tr><tr><td>they are not</td><td>they aren't</td></tr></table>
<p><b>Вопрос</b>: меняем местами — <b>Are</b> you a nurse? <b>Is</b> he busy?<br>Короткий ответ: Yes, I <b>am</b>. / No, he <b>isn't</b>.</p>`,
w:`doctor|врач|My sister is a doctor.
engineer|инженер|He is an engineer.
driver|водитель|The driver is very nice.
nurse|медсестра|She is a nurse in a hospital.
manager|менеджер|Is he a manager?
job|работа (должность)|I like my job.
office|офис|We are in the office.
hospital|больница|The hospital is big.
busy|занятой|I am busy now.
tired|уставший|Are you tired?
happy|счастливый|They are very happy.
old|старый|It is an old car.`,
g:[['She is ___ engineer.','an','a|the'],['He is ___ doctor.','a','an|is'],['I ___ not tired.','am','is|are'],['___ you a nurse?','Are','Is|Am'],['___ he busy?','Is','Are|Am'],['They ___ happy. (не счастливы)','aren\'t','isn\'t|not'],['Is she a manager? — Yes, she ___.','is','does|are'],['Are you tired? — No, I\'m ___.','not','no|don\'t'],['It is ___ old car.','an','a|the'],['He isn\'t ___ driver.','a','an|is']],
o:[['Я не устал.','I am not tired'],['Ты врач?','Are you a doctor'],['Она не медсестра.','She is not a nurse'],['Он инженер.','He is an engineer'],['Они в больнице.','They are in the hospital']]},

{id:'u3',lvl:'A1',ic:'👨‍👩‍👧',t:'Семья',s:'my / your / his / her, притяжательный \'s',
th:`<p>Притяжательные слова стоят <b>перед</b> существительным:</p>
<table><tr><td>I → <b>my</b></td><td>мой</td></tr><tr><td>you → <b>your</b></td><td>твой, ваш</td></tr><tr><td>he → <b>his</b></td><td>его</td></tr><tr><td>she → <b>her</b></td><td>её</td></tr><tr><td>we → <b>our</b></td><td>наш</td></tr><tr><td>they → <b>their</b></td><td>их</td></tr></table>
<p><b>'s</b> показывает, чьё что-то: <b>Tom's</b> car — машина Тома, my <b>sister's</b> name — имя моей сестры.</p>
<p class="tip">💡 Не путай: <b>their</b> (их) — <b>there</b> (там) — <b>they're</b> (они есть).</p>`,
w:`mother|мама|My mother is a teacher.
father|папа|His father is a driver.
sister|сестра|I have one sister.
brother|брат|This is my brother.
son|сын|Their son is five.
daughter|дочь|Her daughter is a student.
wife|жена|His wife is very kind.
husband|муж|Her husband is a doctor.
children|дети|They have two children.
parents|родители|Our parents are young.
young|молодой|She is very young.
married|женат, замужем|Are you married?`,
g:[['This is ___ brother. (мой)','my','me|I'],['Anna and ___ husband are doctors.','her','his|she'],['Tom and ___ wife are at home.','his','her|he'],['We love ___ parents.','our','we|us'],['What is ___ name? (твоё)','your','you|yours'],['It is ___ house. (их)','their','there|they\'re'],['This is ___ car.','Tom\'s','Toms|Tom'],['___ name is Kate.','My sister\'s','My sisters|My sister']],
o:[['Это мой брат.','This is my brother'],['Её муж врач.','Her husband is a doctor'],['Как тебя зовут?','What is your name'],['Наши родители молодые.','Our parents are young'],['Это машина Тома.','This is Tom\'s car']]},

{id:'u4',lvl:'A1',ic:'🎒',t:'Вещи вокруг',s:'this / that / these / those, множественное число',
th:`<table><tr><td></td><td>рядом</td><td>далеко</td></tr><tr><td>один</td><td><b>this</b></td><td><b>that</b></td></tr><tr><td>много</td><td><b>these</b></td><td><b>those</b></td></tr></table>
<p><b>Множественное число</b>: обычно + <b>s</b> (book → books). После s, x, sh, ch + <b>es</b> (box → boxes).</p>
<p>Исключения: man → <b>men</b>, woman → <b>women</b>, child → <b>children</b>, person → <b>people</b>.</p>
<p class="ex"><b>This is</b> my phone. — <b>These are</b> my keys.</p>`,
w:`phone|телефон|This is my new phone.
book|книга|These books are new.
bag|сумка|Is that your bag?
key|ключ|Where are my keys?
table|стол|The keys are on the table.
chair|стул|This chair is small.
window|окно|Open the window, please.
door|дверь|That door is old.
box|коробка|There are two boxes.
pen|ручка|Can I have a pen?
new|новый|I have a new bag.
small|маленький|Our room is small.`,
g:[['___ are my keys. (рядом)','These','This|That'],['___ is my phone. (рядом)','This','These|Those'],['Look at ___ bird over there.','that','this|those'],['I have two ___.','boxes','boxs|box'],['They have three ___.','children','childs|childrens'],['There are two ___ in the room.','men','mans|man'],['Is ___ your bag? (там)','that','those|these'],['___ pens are small. (те)','Those','That|This'],['The ___ are new.','books','book|bookes']],
o:[['Это мой новый телефон.','This is my new phone'],['Эти книги новые.','These books are new'],['Где мои ключи?','Where are my keys'],['Это не моя сумка.','This is not my bag'],['Та дверь старая.','That door is old']]},

{id:'u5',lvl:'A1',ic:'⏰',t:'Время и дни',s:'числа, время, at / on',
th:`<p><b>Который час?</b> — What time is it?</p>
<table><tr><td>7:00</td><td>seven <b>o'clock</b></td></tr><tr><td>7:30</td><td><b>half past</b> seven</td></tr><tr><td>7:15</td><td><b>quarter past</b> seven</td></tr><tr><td>7:45</td><td><b>quarter to</b> eight</td></tr></table>
<p><b>at</b> + время: <b>at</b> 7 o'clock. <b>on</b> + день: <b>on</b> Monday.</p>
<p>Числа: 13 thir<b>teen</b> — 30 thir<b>ty</b>, 15 fif<b>teen</b> — 50 fif<b>ty</b>. Внимание: 40 = <b>forty</b> (без u).</p>`,
w:`hour|час|There are 24 hours in a day.
minute|минута|Wait a minute, please.
day|день|Have a nice day!
week|неделя|I work five days a week.
Monday|понедельник|See you on Monday.
Friday|пятница|Friday is my favourite day.
Sunday|воскресенье|The shop is closed on Sunday.
o'clock|ровно (о часах)|It is seven o'clock.
half|половина|It is half past six.
early|рано|I get up early.
late|поздно|Sorry, I am late.
number|число, номер|What is your phone number?`,
g:[['I get up ___ 7 o\'clock.','at','in|on'],['See you ___ Monday.','on','in|at'],['It\'s half ___ six. (6:30)','past','to|at'],['Число 15','fifteen','fifty|fiveteen'],['Число 40','forty','fourty|fourteen'],['There are seven days in a ___.','week','month|hour'],['There are sixty minutes in an ___.','hour','day|week'],['It\'s quarter ___ nine. (8:45)','to','past|at']],
o:[['Который час?','What time is it'],['Сейчас семь часов.','It is seven o\'clock'],['Увидимся в пятницу.','See you on Friday'],['Урок в девять.','The lesson is at nine'],['Извини, я опоздал.','Sorry I am late']]},

{id:'u6',lvl:'A1',ic:'☀️',t:'Мой день',s:'Present Simple: I / you / we / they',
th:`<p><b>Present Simple</b> — то, что происходит <b>регулярно</b>: привычки, расписание, факты.</p>
<p class="ex">I <b>work</b> every day. We <b>drink</b> tea in the morning.</p>
<p><b>Отрицание</b>: <b>don't</b> + глагол — I <b>don't</b> watch TV.</p>
<p><b>Вопрос</b>: <b>Do</b> + кто + глагол — <b>Do</b> you cook? — Yes, I <b>do</b>. / No, I <b>don't</b>.</p>
<p class="tip">💡 Слова-подсказки: every day, usually, often, sometimes, never.</p>`,
w:`get up|вставать|I get up at seven.
have breakfast|завтракать|We have breakfast at eight.
go|идти, ехать|I go to work by bus.
work|работать|Where do you work?
study|учиться|They study English.
watch|смотреть|We watch TV in the evening.
read|читать|I read every day.
cook|готовить|Do you often cook?
sleep|спать|I sleep eight hours.
every day|каждый день|I learn English every day.
usually|обычно|I usually get up early.
often|часто|We often go to the park.`,
g:[['I ___ up at seven.','get','gets|getting'],['They ___ TV in the evening.','watch','watches|watching'],['We ___ like coffee.','don\'t','doesn\'t|not'],['___ you work here?','Do','Does|Are'],['I usually ___ breakfast at 8.','have','has|having'],['Do you cook? — Yes, I ___.','do','am|does'],['I ___ study on Sunday. (не)','don\'t','not|doesn\'t'],['Where ___ they live?','do','does|are']],
o:[['Я работаю каждый день.','I work every day'],['Мы не смотрим телевизор.','We do not watch TV'],['Ты часто готовишь?','Do you often cook'],['Я обычно встаю рано.','I usually get up early'],['Где ты работаешь?','Where do you work']]},

{id:'u7',lvl:'A1',ic:'🎧',t:'Он работает',s:'Present Simple: he / she / it (-s, does)',
th:`<p>С <b>he / she / it</b> к глаголу добавляем <b>-s</b>: she work<b>s</b>, he like<b>s</b>.</p>
<table><tr><td>watch, go, do</td><td>+ <b>es</b></td><td>watches, goes, does</td></tr><tr><td>study (согл. + y)</td><td>y → <b>ies</b></td><td>studies</td></tr><tr><td>have</td><td>особая</td><td><b>has</b></td></tr></table>
<p><b>Отрицание</b>: <b>doesn't</b> + глагол <i>без -s</i>: He <b>doesn't drink</b> coffee.</p>
<p><b>Вопрос</b>: <b>Does</b> she <b>speak</b> English? — Yes, she <b>does</b>.</p>
<p class="tip">💡 -s «уходит» в does: does she speak<s>s</s>.</p>`,
w:`live|жить|She lives in London.
like|нравиться, любить|He likes music.
play|играть|Tom plays football.
drink|пить|My mother drinks tea.
speak|говорить|Does he speak English?
know|знать|She knows my name.
need|нуждаться|He needs help.
want|хотеть|What does she want?
city|город|London is a big city.
language|язык|He speaks three languages.
music|музыка|I like music.
tea|чай|Do you want some tea?`,
g:[['She ___ in London.','lives','live|living'],['He ___ coffee. (не пьёт)','doesn\'t drink','don\'t drink|not drinks'],['___ your brother speak English?','Does','Do|Is'],['Tom ___ football.','plays','play|playes'],['She ___ TV every evening.','watches','watchs|watch'],['He ___ at university.','studies','studys|study'],['Does she know him? — No, she ___.','doesn\'t','don\'t|isn\'t'],['What ___ he want?','does','do|is'],['My father ___ a new car.','has','have|haves']],
o:[['Она живёт в Лондоне.','She lives in London'],['Он не говорит по-английски.','He does not speak English'],['Твоя сестра любит музыку?','Does your sister like music'],['Мой брат пьёт чай.','My brother drinks tea'],['Что она хочет?','What does she want']]},

{id:'u8',lvl:'A1',ic:'🍎',t:'Еда',s:'some / any, much / many',
th:`<p><b>Исчисляемые</b> можно посчитать: an apple, two eggs. <b>Неисчисляемые</b> — нет: water, milk, rice, bread (без a и без -s).</p>
<table><tr><td>+</td><td><b>some</b></td><td>I want <b>some</b> water.</td></tr><tr><td>− и ?</td><td><b>any</b></td><td>We don't have <b>any</b> bread. Do you have <b>any</b> milk?</td></tr></table>
<p><b>How many</b> + исчисляемые (eggs). <b>How much</b> + неисчисляемые (sugar).</p>
<p><b>a lot of</b> — «много» для любых: a lot of apples, a lot of milk.</p>`,
w:`bread|хлеб|We don't have any bread.
milk|молоко|Do you have any milk?
egg|яйцо|I need three eggs.
apple|яблоко|I eat an apple every day.
rice|рис|Rice is very popular here.
meat|мясо|I don't eat meat.
water|вода|Can I have some water?
sugar|сахар|No sugar, please.
cheese|сыр|There is some cheese in the fridge.
vegetables|овощи|Vegetables are good for you.
hungry|голодный|I am very hungry.
delicious|вкусный|The soup is delicious.`,
g:[['I\'d like ___ water.','some','a|any'],['We don\'t have ___ bread.','any','some|a'],['I eat ___ apple every day.','an','a|some'],['How ___ eggs do you need?','many','much|lot'],['How ___ sugar do you want?','much','many|lot'],['She drinks ___ milk.','a lot of','many|a lot'],['Do you have ___ cheese?','any','a|many'],['I need three ___.','eggs','egg|egges']],
o:[['Я голоден.','I am hungry'],['У нас нет хлеба.','We do not have any bread'],['Я хочу немного воды.','I want some water'],['Сколько яиц?','How many eggs'],['Суп очень вкусный.','The soup is very delicious']]},

{id:'u9',lvl:'A1',ic:'🏠',t:'Мой дом',s:'there is / there are, предлоги места',
th:`<p><b>There is / There are</b> — «есть, находится» (когда говорим, что где-то что-то есть).</p>
<p class="ex"><b>There is</b> a sofa in the room. <b>There are</b> two bedrooms.</p>
<p>Отрицание: there <b>isn't</b> / there <b>aren't any</b>. Вопрос: <b>Is there</b> a fridge? <b>Are there</b> any chairs?</p>
<table><tr><td><b>in</b></td><td>в</td></tr><tr><td><b>on</b></td><td>на</td></tr><tr><td><b>under</b></td><td>под</td></tr><tr><td><b>next to</b></td><td>рядом с</td></tr></table>
<p class="tip">💡 Порядок обратный русскому: «В комнате есть диван» → There is a sofa in the room.</p>`,
w:`room|комната|My room is small.
kitchen|кухня|There is a kitchen in the house.
bedroom|спальня|There are two bedrooms.
bathroom|ванная|Is there a bathroom here?
sofa|диван|The sofa is new.
bed|кровать|The cat is under the bed.
fridge|холодильник|The milk is in the fridge.
wall|стена|The picture is on the wall.
in|в|The keys are in my bag.
on|на|The book is on the table.
under|под|The bag is under the chair.
next to|рядом с|The bank is next to the shop.`,
g:[['___ a sofa in the room.','There is','There are|It is'],['___ two bedrooms.','There are','There is|They are'],['___ there a fridge in the kitchen?','Is','Are|Does'],['The cat is ___ the bed. (под)','under','on|in'],['The milk is ___ the fridge.','in','on|at'],['The picture is ___ the wall.','on','in|under'],['There ___ any chairs.','aren\'t','isn\'t|not'],['The bank is ___ the shop. (рядом)','next to','near to|next']],
o:[['В доме есть кухня.','There is a kitchen in the house'],['На кухне два окна.','There are two windows in the kitchen'],['Кот под кроватью.','The cat is under the bed'],['Здесь есть ванная?','Is there a bathroom here'],['Ключи на столе.','The keys are on the table']]},

{id:'u10',lvl:'A1',ic:'💪',t:'Я могу',s:'can / can\'t',
th:`<p><b>can</b> — могу, умею. Одна форма для всех лиц, глагол после — <b>без to</b> и без -s.</p>
<p class="ex">I <b>can swim</b>. She <b>can sing</b> (не <s>cans</s>, не <s>can to sing</s>).</p>
<p>Отрицание: <b>can't</b> (cannot). Вопрос: <b>Can</b> you drive? — Yes, I <b>can</b>. / No, I <b>can't</b>.</p>
<p class="tip">💡 Can I...? — вежливая просьба: <b>Can I</b> open the window?</p>`,
w:`can|мочь, уметь|I can swim.
swim|плавать|Can you swim?
drive|водить машину|She can't drive.
sing|петь|He can sing very well.
dance|танцевать|Can you dance?
help|помогать|Can you help me?
open|открывать|Can I open the window?
understand|понимать|I can't understand you.
well|хорошо (как)|She speaks English well.
a little|немного|I can speak English a little.
of course|конечно|Of course I can help.`,
g:[['I ___ swim. (умею)','can','cans|can to'],['She can ___ very well.','sing','sings|to sing'],['___ you help me?','Can','Do|Are'],['He ___ drive. (не умеет)','can\'t','doesn\'t can|not can'],['Can you dance? — Yes, I ___.','can','do|am'],['___ I open the window?','Can','Do|Am'],['I can ___ English a little.','speak','speaks|to speak']],
o:[['Я умею плавать.','I can swim'],['Ты можешь мне помочь?','Can you help me'],['Она не умеет водить.','She can\'t drive'],['Я немного говорю по-английски.','I can speak English a little'],['Конечно, я могу помочь.','Of course I can help']]},

{id:'u11',lvl:'A1',ic:'📱',t:'Прямо сейчас',s:'Present Continuous',
th:`<p><b>Present Continuous</b> — то, что происходит <b>сейчас</b>, в момент речи.</p>
<p><b>am / is / are</b> + глагол<b>-ing</b>: I <b>am reading</b>. She <b>is working</b>.</p>
<table><tr><td>write → writ<b>ing</b></td><td>-e убираем</td></tr><tr><td>run → run<b>ning</b></td><td>согласная удваивается</td></tr></table>
<p>Отрицание: She <b>isn't</b> listening. Вопрос: <b>Are</b> you listening? <b>What are</b> you doing?</p>
<p class="tip">💡 Сравни: I <b>work</b> every day (обычно) — I'<b>m working</b> now (сейчас).</p>`,
w:`now|сейчас|I am busy now.
wait|ждать|We are waiting for you.
look|смотреть, взглянуть|Look! It is snowing.
listen|слушать|Are you listening?
write|писать|She is writing a letter.
wear|носить (одежду)|He is wearing a black coat.
rain|идти (о дожде), дождь|It is raining.
talk|разговаривать|They are talking on the phone.
call|звонить|Who is calling?
walk|гулять, идти пешком|We are walking in the park.
at the moment|в данный момент|She is not working at the moment.`,
g:[['I ___ reading now.','am','is|are'],['They are ___ TV.','watching','watch|watches'],['She ___ working at the moment.','isn\'t','aren\'t|don\'t'],['___ you listening?','Are','Do|Is'],['Take an umbrella. It\'s ___.','raining','rain|rains'],['Look! He ___ fast.','is running','is runing|runs'],['What ___ you doing?','are','do|is'],['She is ___ a letter.','writing','writeing|writting']],
o:[['Я сейчас работаю.','I am working now'],['Что ты делаешь?','What are you doing'],['Идёт дождь.','It is raining'],['Она не слушает.','She is not listening'],['Мы ждём тебя.','We are waiting for you']]},

{id:'u12',lvl:'A2',ic:'📅',t:'Вчера',s:'was / were',
th:`<p>Прошедшее время от <b>to be</b>:</p>
<table><tr><td>I / he / she / it</td><td><b>was</b></td></tr><tr><td>you / we / they</td><td><b>were</b></td></tr></table>
<p class="ex">I <b>was</b> at home yesterday. They <b>were</b> at the party.</p>
<p>Отрицание: <b>wasn't / weren't</b>. Вопрос: <b>Were</b> you tired? <b>Where were</b> you?</p>
<p>Слова-подсказки: yesterday, last night, two days <b>ago</b>, <b>in</b> 1998.</p>`,
w:`yesterday|вчера|I was at home yesterday.
last night|вчера вечером|It was cold last night.
ago|назад|I was there two days ago.
born|рождён|I was born in 1998.
at home|дома|Were you at home?
weather|погода|The weather was good.
cold|холодный|It was very cold.
hot|жаркий|The summer was hot.
party|вечеринка|They were at the party.
school|школа|She wasn't at school yesterday.
trip|поездка|The trip was great.`,
g:[['I ___ at home yesterday.','was','were|am'],['They ___ at the party.','were','was|are'],['___ you tired yesterday?','Were','Was|Did'],['It ___ cold last night.','was','were|is'],['She ___ at school yesterday. (не была)','wasn\'t','weren\'t|didn\'t'],['I was born ___ 1998.','in','on|at'],['Where ___ you yesterday?','were','was|did'],['I was there two days ___.','ago','last|before']],
o:[['Вчера было холодно.','It was cold yesterday'],['Где ты был?','Where were you'],['Я был дома.','I was at home'],['Они не были на вечеринке.','They were not at the party'],['Погода была хорошая.','The weather was good']]},

{id:'u13',lvl:'A2',ic:'🎬',t:'Выходные',s:'Past Simple',
th:`<p><b>Past Simple</b> — законченное действие в прошлом.</p>
<p>Правильные глаголы + <b>-ed</b>: play → play<b>ed</b>, visit → visit<b>ed</b>, stay → stay<b>ed</b>.</p>
<p>Неправильные — запоминаем: go → <b>went</b>, see → <b>saw</b>, have → <b>had</b>, buy → <b>bought</b>, meet → <b>met</b>, make → <b>made</b>, do → <b>did</b>.</p>
<p>Отрицание и вопрос — через <b>did</b>, а глагол в начальной форме:<br>I <b>didn't go</b>. <b>Did</b> you <b>see</b> him?</p>
<p class="tip">💡 После did — никогда went/saw: did you <s>went</s> → did you <b>go</b>.</p>`,
w:`went|пошёл, поехал (go)|I went to the cinema.
saw|увидел (see)|We saw a good film.
had|имел, ел (have)|We had dinner at home.
did|делал (do)|What did you do?
bought|купил (buy)|She bought a new phone.
made|сделал (make)|He made a cake.
visited|навестил|I visited my parents.
played|играл|We played football.
stayed|остался|They stayed at home.
met|встретил (meet)|I met a friend.
last weekend|в прошлые выходные|What did you do last weekend?
then|потом|Then we went home.`,
g:[['I ___ to the cinema yesterday.','went','go|goed'],['We ___ football last Sunday.','played','play|plaied'],['She ___ a new phone.','bought','buyed|buys'],['___ you see him?','Did','Do|Was'],['I didn\'t ___ to work.','go','went|goes'],['He ___ his friend last week.','met','meeted|meets'],['What did you ___ last weekend?','do','did|done'],['They ___ at home.','stayed','stay|staied']],
o:[['Я пошёл в кино.','I went to the cinema'],['Что ты делал вчера?','What did you do yesterday'],['Мы не играли.','We did not play'],['Она купила хлеб.','She bought bread'],['Я встретил друга.','I met a friend']]},

{id:'u14',lvl:'A2',ic:'✈️',t:'Планы',s:'going to / will',
th:`<p><b>be going to</b> — план, решение принято <b>заранее</b>:<br>I'<b>m going to</b> visit my parents next week.</p>
<p><b>will</b> — решение <b>в момент речи</b>, обещание, прогноз:<br>The phone is ringing — I'<b>ll</b> answer it. I think it <b>will</b> rain.</p>
<p>Отрицание: <b>won't</b> (will not), <b>I'm not going to</b>.</p>
<p>Вопрос: <b>Are</b> you <b>going to</b> buy a ticket? <b>Will</b> you help me?</p>`,
w:`tomorrow|завтра|See you tomorrow.
next week|на следующей неделе|I'm going to travel next week.
plan|план|What are your plans?
travel|путешествовать|I love to travel.
start|начинать|We will start soon.
finish|заканчивать|When will you finish?
soon|скоро|See you soon!
maybe|может быть|Maybe I will come.
probably|вероятно|It will probably rain.
holiday|отпуск, каникулы|We are going to have a holiday.
ticket|билет|I need a ticket.`,
g:[['I\'m ___ to visit my parents.','going','go|will'],['She ___ travel next week.','is going to','going to|will to'],['I think it ___ rain tomorrow.','will','is|going'],['The phone is ringing. I ___ answer it.','\'ll','\'m going|am'],['___ you going to buy a ticket?','Are','Do|Will'],['I promise I ___ tell anyone.','won\'t','will not to|don\'t'],['We are going to ___ soon.','start','starting|starts']],
o:[['Я собираюсь путешествовать.','I am going to travel'],['Завтра будет дождь.','It will rain tomorrow'],['Мы скоро начнём.','We will start soon'],['Я тебе помогу.','I will help you'],['Ты собираешься купить билет?','Are you going to buy a ticket']]},

{id:'u15',lvl:'A2',ic:'⚖️',t:'Сравнения',s:'bigger, the biggest, more interesting',
th:`<table><tr><td>короткие</td><td>tall → tall<b>er</b> → the tall<b>est</b></td></tr><tr><td>на -y</td><td>easy → eas<b>ier</b> → the eas<b>iest</b></td></tr><tr><td>согл.+глас.+согл.</td><td>big → big<b>ger</b> → the big<b>gest</b></td></tr><tr><td>длинные</td><td><b>more</b> interesting → <b>the most</b> interesting</td></tr><tr><td>исключения</td><td>good → <b>better</b> → <b>the best</b><br>bad → <b>worse</b> → <b>the worst</b></td></tr></table>
<p>«Чем» = <b>than</b>: He is taller <b>than</b> me.</p>`,
w:`tall|высокий|My brother is tall.
short|короткий, низкий|She is shorter than me.
fast|быстрый|This car is very fast.
slow|медленный|The bus is slow.
good|хороший|This is a good idea.
better|лучше|Tea is better than coffee.
bad|плохой|The weather is bad.
worse|хуже|This film is worse than the first.
cheap|дешёвый|Tea is cheaper than coffee.
expensive|дорогой|This phone is expensive.
interesting|интересный|This book is more interesting.
than|чем|He is older than me.`,
g:[['My brother is ___ than me.','taller','more tall|tallest'],['This is the ___ day of my life.','best','better|goodest'],['A car is ___ than a bike.','faster','more fast|fastest'],['This book is ___ than that one.','more interesting','interestinger|most interesting'],['Everest is the ___ mountain in the world.','highest','higher|most high'],['This film is ___ than the first one.','worse','badder|worst'],['She is ___ than her sister.','older','more old|oldest'],['Moscow is ___ than Tashkent.','bigger','biger|more big']],
o:[['Он выше меня.','He is taller than me'],['Это лучший день.','This is the best day'],['Чай дешевле кофе.','Tea is cheaper than coffee'],['Эта книга интереснее.','This book is more interesting'],['Москва больше Ташкента.','Moscow is bigger than Tashkent']]},

{id:'u16',lvl:'A2',ic:'🌍',t:'Опыт',s:'Present Perfect',
th:`<p><b>Present Perfect</b> = <b>have / has</b> + 3-я форма глагола. Важен <b>результат</b> или <b>опыт</b>, а не когда именно.</p>
<p class="ex">I <b>have been</b> to London. She <b>has finished</b>.</p>
<table><tr><td><b>ever</b></td><td>когда-нибудь (в вопросах)</td></tr><tr><td><b>never</b></td><td>никогда</td></tr><tr><td><b>already</b></td><td>уже</td></tr><tr><td><b>yet</b></td><td>ещё не / уже? (в конце)</td></tr><tr><td><b>just</b></td><td>только что</td></tr></table>
<p>3-я форма: be → <b>been</b>, see → <b>seen</b>, do → <b>done</b>, eat → <b>eaten</b>, правильные → <b>-ed</b>.</p>
<p class="tip">💡 Если есть точное время (yesterday, in 2020) — нужен Past Simple, не Perfect.</p>`,
w:`ever|когда-либо|Have you ever been to Paris?
never|никогда|I have never seen snow.
already|уже|She has already finished.
yet|ещё (не), уже (в вопросе)|I haven't eaten yet.
just|только что|We have just arrived.
been|был (be)|I have been to London.
seen|видел (see)|Have you seen this film?
done|сделал (do)|I have done my homework.
eaten|ел (eat)|Have you eaten?
tried|пробовал|Have you ever tried plov?
country|страна|I have visited five countries.
abroad|за границей|He has been abroad twice.`,
g:[['I have ___ been to London.','never','ever|yet'],['Have you ___ tried sushi?','ever','never|yet'],['She ___ already finished.','has','have|is'],['I haven\'t done it ___.','yet','already|just'],['We have ___ arrived. (только что)','just','yet|ever'],['Have you ___ this film?','seen','saw|see'],['He has ___ abroad twice.','been','was|be'],['They ___ eaten yet.','haven\'t','hasn\'t|didn\'t']],
o:[['Я никогда не был в Лондоне.','I have never been to London'],['Ты когда-нибудь пробовал плов?','Have you ever tried plov'],['Она уже закончила.','She has already finished'],['Я ещё не поел.','I have not eaten yet'],['Мы только что пришли.','We have just arrived']]}
];
