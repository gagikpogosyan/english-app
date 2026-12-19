/* Расширение A1. PLUS — добавка к старым юнитам: слова (урок «Слова, часть 2»), грамматика, фразы, вопросы для разговора.
   Добавлять только В КОНЕЦ списков: номер строки — это ключ карточки повторения в сохранённом прогрессе.
   NEWU — новые юниты: after — после какого юнита стоит. Собирает всё plus_core.js. Материал авторский. */
'use strict';
const PLUS={},NEWU=[];
Object.assign(PLUS,{
u1:{w:`friend|друг|This is my friend Lisa.
country|страна|Spain is a beautiful country.
English|английский; англичанин|My teacher is English.
Russian|русский|We are Russian.
good morning|доброе утро|Good morning, Anna!
goodbye|до свидания|Goodbye, see you tomorrow!
please|пожалуйста (просьба)|Coffee, please.
thank you|спасибо|Thank you, Tom.
sorry|извини, извините|I am sorry, I am late.
yes|да|Yes, I am a student.
nice|приятный, хороший|Your friends are very nice.
here|здесь|We are here.`,
g:[['Where ___ you from?','are','is|am'],['My friends ___ Russian.','are','is|am'],['Anna ___ here today.','is','are|am'],['___ are my friend.','You','She|I'],['Lisa and I ___ students.','are','am|is'],['My teachers ___ very nice.','are','is|am']],
o:[['Это мой друг.','This is my friend'],['Мои друзья здесь.','My friends are here'],['Он из Англии.','He is from England'],['Вы очень добрые.','You are very kind'],['Моя учительница англичанка.','My teacher is English']],
tk:[['Who is your best friend?','Кто твой лучший друг?','My best friend is Tom. He is a student.'],['How are you today?','Как ты сегодня?','I am fine, thank you. I am a little tired.']]},
u2:{w:`cook|повар|My father is a cook.
shop assistant|продавец|She is a shop assistant.
police officer|полицейский|He is a police officer.
waiter|официант|The waiter is very nice.
artist|художник|My friend is an artist.
company|компания|It is a big company.
school|школа|Our school is new.
boss|начальник|My boss is kind.
bad|плохой|It is not a bad job.
sad|грустный|Why are you sad?
angry|злой|The boss is angry today.
ready|готов|Are you ready?`,
g:[['My friend is ___ artist.','an','a|the'],['She is ___ waiter.','a','an|the'],['We ___ ready. (не готовы)','aren\'t || are not','isn\'t|am not'],['___ I late?','Am','Is|Are'],['___ your parents at work?','Are','Is|Am'],['It ___ a bad job. (не плохая)','isn\'t || is not','aren\'t|am not']],
o:[['Ты готов?','Are you ready'],['Мой начальник не злой.','My boss is not angry'],['Она художница.','She is an artist'],['Это большая компания?','Is it a big company'],['Почему ты грустный?','Why are you sad']],
tk:[['What is your job?','Кем ты работаешь?','I am a manager. My job is interesting.'],['Are you busy today?','Ты сегодня занят?','Yes, I am. I am at work now.']]},
u3:{w:`grandmother|бабушка|My grandmother is seventy.
grandfather|дедушка|His grandfather is very old.
uncle|дядя|My uncle is an engineer.
aunt|тётя|Her aunt is a nurse.
cousin|двоюродный брат или сестра|My cousin is a driver.
baby|малыш|The baby is very small.
family|семья|My family is big.
name|имя|His name is Max.
dog|собака|Our dog is five.
cat|кошка|Their cat is black.
house|дом|My parents' house is old.
single|не женат, не замужем|He is single.`,
g:[['Max is a driver. ___ car is new. (его)','His','Her|He'],['We are here with ___ dog. (нашей)','our','we|us'],['My ___ house is old. (дом бабушки)','grandmother\'s','grandmothers|grandmother'],['Kate is married. ___ husband is a cook.','Her','His|She'],['They are happy. ___ son is a doctor.','Their','They|His'],['I am Anna and this is ___ cat.','my','I|me']],
o:[['Моя семья большая.','My family is big'],['Его бабушка врач.','His grandmother is a doctor'],['Это их дом.','This is their house'],['Нашей собаке пять лет.','Our dog is five'],['Как зовут твоего брата?','What is your brother\'s name']],
tk:[['Tell me about your family.','Расскажи о своей семье.','My family is not big. My mother is a teacher and my father is a driver. I have one sister.'],['What is your mother\'s name?','Как зовут твою маму?','Her name is Elena. She is a doctor.']]},
u4:{w:`cup|чашка|This is my cup.
bottle|бутылка|That bottle is small.
umbrella|зонт|Is this your umbrella?
watch|наручные часы|That watch is old.
picture|картина, фото|These pictures are nice.
computer|компьютер|This computer is new.
glasses|очки|Where are my glasses?
money|деньги|This is my money.
card|карта, карточка|Is that your card?
black|чёрный|These bags are black.
white|белый|Those chairs are white.
red|красный|That red car is nice.`,
g:[['___ are my glasses. (рядом)','These','This|That'],['Look at ___ white house over there.','that','those|these'],['Two ___ are on the table. (watch)','watches','watchs|watch'],['Those ___ are teachers. (woman)','women','womans|woman'],['___ is your umbrella here.','This','These|Those'],['The ___ are at school. (child)','children','childs|childrens']],
o:[['Это твой зонт?','Is this your umbrella'],['Те стулья белые.','Those chairs are white'],['Эти картины старые.','These pictures are old'],['Где мои очки?','Where are my glasses'],['Эта красная сумка новая.','This red bag is new']],
tk:[['What is on your table now?','Что сейчас на твоём столе?','This is my phone and these are my keys. My cup is here too.'],['What is in your bag?','Что у тебя в сумке?','My keys, my phone and a small umbrella.']]},
u5:{w:`Tuesday|вторник|The lesson is on Tuesday.
Wednesday|среда|We are at home on Wednesday.
Thursday|четверг|The party is on Thursday.
Saturday|суббота|See you on Saturday!
weekend|выходные|I am free at the weekend.
morning|утро|I am tired in the morning.
afternoon|время после обеда|The shop is open in the afternoon.
evening|вечер|They are at home in the evening.
night|ночь|It is cold at night.
twenty|двадцать|My brother is twenty.
fifty|пятьдесят|It is ten fifty.
quarter|четверть|It is quarter past six.`,
g:[['I am at home ___ the evening.','in','at|on'],['The shop is closed ___ night.','at','in|on'],['My lesson is ___ Thursday.','on','in|at'],['It is quarter ___ six. (6:15)','past','to|at'],['It is ten ___ eight. (7:50)','to','past|on'],['See you ___ the morning.','in','on|at']],
o:[['Урок во вторник.','The lesson is on Tuesday'],['Ночью холодно.','It is cold at night'],['Половина девятого.','It is half past eight'],['Увидимся утром.','See you in the morning'],['В субботу я свободен.','I am free on Saturday']],
tk:[['What time is it now?','Который сейчас час?','It is half past seven.'],['What is your favourite day of the week?','Какой твой любимый день недели?','My favourite day is Saturday, because I am free.']]},
u6:{w:`have lunch|обедать|We have lunch at one.
have dinner|ужинать|They have dinner at seven.
have a shower|принимать душ|I have a shower in the morning.
go to bed|ложиться спать|I go to bed at eleven.
get home|приходить домой|We get home at six.
come|приходить|They come to the office early.
leave|уходить, выходить|I leave the house at eight.
meet|встречать|We meet our friends on Friday.
wash|мыть|I wash my car on Sunday.
clean|убирать, чистить|They clean the flat every week.
free time|свободное время|What do you do in your free time?
together|вместе|We cook together.`,
g:[['I ___ a shower in the morning.','have','has|having'],['They ___ go to bed early. (не ложатся)','don\'t || do not','doesn\'t|aren\'t'],['___ you meet your friends on Friday?','Do','Are|Does'],['What time ___ they have lunch?','do','are|does'],['We ___ the flat every week. (clean)','clean','cleans|are clean'],['Do you often cook at home? — Yes, I ___.','do','am|cook']],
o:[['Я ложусь спать в одиннадцать.','I go to bed at eleven'],['Мы обедаем вместе.','We have lunch together'],['Они не приходят рано.','They do not come early'],['Во сколько ты выходишь из дома?','What time do you leave the house'],['Что вы делаете в свободное время?','What do you do in your free time']],
tk:[['What do you do in the morning?','Что ты делаешь утром?','I get up at seven, have a shower and have breakfast. I leave the house at eight.'],['What do you do after work?','Что ты делаешь после работы?','I get home, cook dinner and watch a film.']]},
u7:{w:`love|любить|My sister loves music.
hate|ненавидеть|He hates tea with milk.
teach|преподавать|She teaches English.
learn|учить, изучать|My son learns English at school.
start|начинаться|The lesson starts at nine.
finish|заканчиваться|His work finishes at six.
think|думать|He thinks about his job every day.
help|помогать|My brother helps our parents.
use|использовать|She uses this computer.
travel|путешествовать|My boss travels a lot.
ask|спрашивать|The teacher asks many questions.
answer|отвечать|He answers in English.`,
g:[['The film ___ at eight. (start)','starts','start|starting'],['She ___ Spanish. (teach)','teaches','teachs|teach'],['My brother ___ at home. (study)','studies','studys|study'],['He ___ a car. (have)','has','haves|have'],['Where ___ your sister work?','does','do|is'],['My father ___ like tea. (не любит)','doesn\'t || does not','don\'t|isn\'t']],
o:[['Она преподаёт английский.','She teaches English'],['Урок начинается в девять.','The lesson starts at nine'],['У него есть машина.','He has a car'],['Где работает твой брат?','Where does your brother work'],['Мой начальник много путешествует.','My boss travels a lot']],
tk:[['What does your best friend do every day?','Что каждый день делает твой лучший друг?','He gets up early and goes to work. In the evening he plays football.'],['What does your mother like?','Что любит твоя мама?','She likes flowers and old films. She doesn\'t like loud music.']]},
u8:{w:`potato|картофелина|I need one potato for the soup.
tomato|помидор|This tomato is very good.
fish|рыба|We eat fish on Friday.
chicken|курица|The chicken is delicious.
butter|масло|There is some butter on the bread.
salt|соль|The soup needs some salt.
juice|сок|I drink orange juice in the morning.
coffee|кофе|I drink too much coffee.
ice cream|мороженое|Children love ice cream.
fruit|фрукты|I eat some fruit every day.
thirsty|хотеть пить|I am thirsty, I need some water.
a lot of|много|We eat a lot of vegetables.`,
g:[['There isn\'t ___ butter.','any','some|many'],['How ___ coffee do you drink?','much','many|a lot'],['How ___ tomatoes do we need?','many','much|any'],['I drink a lot ___ water.','of','for|—'],['Is there ___ juice?','any','many|a'],['We have ___ fish for dinner. (немного)','some','any|many']],
o:[['Я хочу пить.','I am thirsty'],['Сколько кофе ты пьёшь?','How much coffee do you drink'],['Мы едим много фруктов.','We eat a lot of fruit'],['Масла нет.','There is not any butter'],['Курица вкусная.','The chicken is delicious']],
tk:[['What do you usually have for breakfast?','Что ты обычно ешь на завтрак?','I usually have two eggs, some bread and cheese. I drink tea with milk.'],['What food do you not like?','Какую еду ты не любишь?','I don\'t like fish, but I eat a lot of meat.']]},
u9:{w:`flat|квартира|There are three rooms in my flat.
floor|пол; этаж|The bag is on the floor.
garden|сад|There is a big garden here.
lamp|лампа|The lamp is next to the bed.
mirror|зеркало|There is a mirror in the bathroom.
shelf|полка|The books are on the shelf.
cooker|плита|There is a cooker in the kitchen.
behind|за, позади|The cat is behind the sofa.
in front of|перед|The table is in front of the window.
between|между|The lamp is between the bed and the door.
above|над|The picture is above the sofa.
comfortable|удобный|This sofa is very comfortable.`,
g:[['The picture is ___ the sofa. (над)','above','under|in'],['The cat is ___ the door. (за)','behind','between|above'],['There ___ a mirror in the bathroom.','is','are|be'],['___ there any books on the shelf?','Are','Is|Do'],['The bank is ___ the shop and the school.','between','next|in front'],['There ___ two lamps in the room.','are','is|be']],
o:[['Перед домом есть сад.','There is a garden in front of the house'],['Книги на полке.','The books are on the shelf'],['В моей квартире две комнаты.','There are two rooms in my flat'],['Кошка за диваном.','The cat is behind the sofa'],['Этот диван удобный.','This sofa is comfortable']],
tk:[['What is there in your room?','Что есть в твоей комнате?','There is a bed, a table and two chairs. There is a lamp next to the bed.'],['What is your favourite room? Why?','Какая твоя любимая комната и почему?','My favourite room is the kitchen, because we have dinner there together.']]},
u10:{w:`ride a bike|ездить на велосипеде|My son can ride a bike.
play chess|играть в шахматы|Can you play chess?
draw|рисовать|She can draw very well.
fix|чинить|My father can fix cars.
run|бегать|He can run very fast.
jump|прыгать|The cat can jump onto the table.
count|считать|The baby can count to ten.
speak|говорить|I can speak two languages.
badly|плохо|I can sing, but badly.
fast|быстро|You can read very fast.
guitar|гитара|He can play the guitar.
piano|пианино|She can play the piano.`,
g:[['She can ___ very well. (draw)','draw','draws|to draw'],['Can he ___ a bike?','ride','rides|riding'],['I can play ___ guitar.','the','a|—'],['My father ___ fix cars. (умеет)','can','cans|is can'],['Can you help me? — Of course I ___.','can','do|am'],['He ___ swim. He is afraid of water. (не умеет)','can\'t || cannot','don\'t can|isn\'t can']],
o:[['Мой сын умеет ездить на велосипеде.','My son can ride a bike'],['Ты умеешь играть в шахматы?','Can you play chess'],['Я плохо рисую.','I draw badly'],['Она не умеет играть на гитаре.','She can\'t play the guitar'],['На скольких языках ты говоришь?','How many languages can you speak']],
tk:[['What can you do very well?','Что ты умеешь делать очень хорошо?','I can cook very well. I can also play chess.'],['What can\'t you do, but want to learn?','Чего ты не умеешь, но хочешь научиться?','I can\'t play the guitar, but I want to learn.']]},
u11:{w:`sit|сидеть|We are sitting in the garden.
stand|стоять|A man is standing at the door.
smile|улыбаться|The baby is smiling.
laugh|смеяться|Why are you laughing?
cry|плакать|The child is crying.
carry|нести|She is carrying a heavy bag.
shirt|рубашка|He is wearing a white shirt.
dress|платье|She is wearing a red dress.
shoes|обувь, туфли|I am looking for my shoes.
jeans|джинсы|He is wearing blue jeans.
coat|пальто|She is putting on her coat.
outside|снаружи, на улице|The children are playing outside.`,
g:[['The baby ___. (cry, сейчас)','is crying','cries|is cry'],['What ___ she wearing?','is','does|are'],['They ___ in the garden now. (sit)','are sitting','are siting|sit'],['He is ___ his bag. (carry)','carrying','carring|carry'],['Why are you ___? (laugh)','laughing','laugh|laughs'],['I\'m not ___ my coat. (wear)','wearing','wear|wears']],
o:[['Почему ты смеёшься?','Why are you laughing'],['На нём белая рубашка.','He is wearing a white shirt'],['Дети играют на улице.','The children are playing outside'],['Что на ней надето?','What is she wearing'],['Мы сейчас не сидим дома.','We are not sitting at home now']],
tk:[['What are you wearing now?','Что на тебе сейчас надето?','I am wearing blue jeans and a white shirt.'],['What are people around you doing now?','Что сейчас делают люди вокруг тебя?','My sister is cooking and my father is watching TV.']]}
});
NEWU.push(
{after:'u3',id:'a1',lvl:'A1',ic:'🎁',t:'У меня есть',s:'have / has, don\'t have',
th:`<p><b>have</b> — «иметь, у меня есть». С he / she / it — <b>has</b>.</p>
<table><tr><td>I / you / we / they</td><td><b>have</b></td><td>I have a car.</td></tr><tr><td>he / she / it</td><td><b>has</b></td><td>She has a dog.</td></tr></table>
<p><b>Нет чего-то</b>: I <b>don't have</b> a car. He <b>doesn't have</b> a dog (после doesn't снова <b>have</b>, не has).</p>
<p><b>Вопрос</b>: <b>Do</b> you <b>have</b> a pen? <b>Does</b> she <b>have</b> children? — Yes, she does. / No, she doesn't.</p>
<p>Британцы часто говорят <b>have got</b>: I've got a car. Смысл тот же.</p>
<p class="tip">💡 «У меня есть» — не At me is, а просто <b>I have</b>.</p>`,
w:`have|иметь|I have two brothers.
has|имеет (he / she / it)|She has a new job.
bike|велосипед|My son has a bike.
camera|камера, фотоаппарат|Do you have a camera?
idea|идея|I have a good idea.
question|вопрос|Do you have a question?
problem|проблема|We have a small problem.
garage|гараж|They don't have a garage.
pet|домашнее животное|Does he have a pet?
time|время|I don't have time today.
headache|головная боль|I have a headache.
long|длинный|She has long hair.
hair|волосы|He has black hair.
eyes|глаза|The baby has blue eyes.
blue|голубой, синий|I have a blue car.
green|зелёный|My cat has green eyes.
brown|коричневый|They have a brown dog.
big|большой|We have a big family.
toy|игрушка|The baby has many toys.
passport|паспорт|I have a Russian passport.
appointment|запись, встреча|I have an appointment at two.
lucky|везучий|You have a great family, you are lucky.
only|только|We only have one car.
also|также|She also has a sister.`,
g:[['She ___ a new job.','has','have|haves'],['I ___ two brothers.','have','has|am'],['He doesn\'t ___ a car.','have','has|having'],['___ you have a pen?','Do','Have|Does'],['___ she have children?','Does','Do|Has'],['We ___ have time today.','don\'t || do not','doesn\'t|haven\'t'],['Does he have a pet? — Yes, he ___.','does','has|do'],['My parents ___ a big house.','have','has|are'],['The baby ___ blue eyes.','has','have|is'],['They ___ a garage. (нет)','don\'t have || do not have','doesn\'t have|haven\'t'],['Do you have a question? — No, I ___.','don\'t || do not','haven\'t|doesn\'t'],['It ___ green eyes. (о кошке)','has','have|is'],['I have ___ appointment at two.','an','a|the'],['What colour hair does she ___?','have','has|is']],
o:[['У меня есть хорошая идея.','I have a good idea'],['У неё длинные волосы.','She has long hair'],['У тебя есть вопрос?','Do you have a question'],['У него нет машины.','He does not have a car'],['У нас большая семья.','We have a big family'],['У меня нет времени.','I do not have time'],['У неё есть дети?','Does she have children'],['У меня болит голова.','I have a headache'],['У них только один велосипед.','They only have one bike'],['У кошки зелёные глаза.','The cat has green eyes']],
tx:{t:'Two sisters',s:`Emma and Lucy are sisters, but they are very different. | Эмма и Люси сёстры, но они очень разные.
Emma has long black hair and brown eyes. | У Эммы длинные чёрные волосы и карие глаза.
Lucy has short hair and her eyes are green. | У Люси короткие волосы, а глаза зелёные.
Emma has a husband and two children. | У Эммы есть муж и двое детей.
They have a big house, but they don't have a garden. | У них большой дом, но нет сада.
Lucy is single. | Люси не замужем.
She doesn't have a house, she has a small flat. | У неё нет дома, у неё маленькая квартира.
She has two cats and an old dog. | У неё две кошки и старая собака.
On Sunday the sisters have lunch together. | В воскресенье сёстры обедают вместе.
Lucy always has toys for the children. | У Люси всегда есть игрушки для детей.`,
q:[['Emma and Lucy are friends from school.','F'],['Who has green eyes?','Lucy','Emma|the dog'],['Emma\'s family doesn\'t have a garden.','T'],['What does Lucy have?','a small flat','a big house|two children'],['How many animals does Lucy have?','three','two|four'],['When do they have lunch together?','on Sunday','on Friday|every day']]},
wr:['Напиши, что у тебя есть и чего нет: семья, животные, вещи. 4–5 предложений с have / don\'t have.','I have a small family. I have one brother. He has a car, but I don\'t have a car. We don\'t have any pets. I also have an old guitar.'],
tk:[['Do you have any pets?','У тебя есть домашние животные?','Yes, I have a cat. She has green eyes.'],['What does your friend look like?','Как выглядит твой друг?','He has short brown hair and blue eyes.'],['What do you always have in your bag?','Что у тебя всегда в сумке?','I always have my phone, my keys and some water.']],
mu:['have and have got']},

{after:'u4',id:'a2',lvl:'A1',ic:'❓',t:'Кто, что, где',s:'what / who / where / when / why / how + to be',
th:`<p>Вопросительное слово стоит <b>первым</b>, потом am / is / are, потом о ком или о чём речь.</p>
<table><tr><td><b>What</b></td><td>что, какой</td><td>What is this?</td></tr><tr><td><b>Who</b></td><td>кто</td><td>Who is that man?</td></tr><tr><td><b>Where</b></td><td>где</td><td>Where are my keys?</td></tr><tr><td><b>When</b></td><td>когда</td><td>When is the party?</td></tr><tr><td><b>Why</b></td><td>почему</td><td>Why are you sad?</td></tr><tr><td><b>How</b></td><td>как</td><td>How is your mother?</td></tr></table>
<p><b>How + прилагательное</b>: How <b>old</b> are you? (сколько лет) How <b>much</b> is it? (сколько стоит) How <b>far</b> is it? (как далеко)</p>
<p><b>What + существительное</b>: What <b>colour</b> is your car? What <b>time</b> is it?</p>
<p class="tip">💡 Не меняй порядок: не Where my keys are? а Where <b>are my keys</b>?</p>`,
w:`what|что, какой|What is your name?
who|кто|Who is that woman?
where|где, куда|Where is the station?
when|когда|When is your birthday?
why|почему|Why are you angry?
how|как|How is your father?
how old|сколько лет|How old is your son?
how much|сколько (стоит)|How much is this bag?
because|потому что|I am happy because it is Friday.
birthday|день рождения|My birthday is in May.
colour|цвет|What colour is your car?
favourite|любимый|What is your favourite film?
man|мужчина|Who is that man?
woman|женщина|That woman is my boss.
address|адрес|What is your address?
email|электронная почта|My email is on the card.
station|вокзал, станция|Where is the station?
bank|банк|The bank is here.
toilet|туалет|Excuse me, where is the toilet?
far|далеко|How far is the bank?
near|рядом, близко|The shop is near my house.
excuse me|извините (обращение)|Excuse me, what time is it?
price|цена|What is the price of this bag?
different|другой, разный|These bags are different.`,
g:[['___ is your name?','What','Who|How'],['___ is that man? — He is my uncle.','Who','What|Where'],['___ are you from?','Where','When|Who'],['___ is the party? — On Friday.','When','Where|What'],['___ are you sad? — Because I am tired.','Why','How|What'],['___ is your mother? — She is fine.','How','Who|What'],['How ___ is your son? — He is ten.','old','much|far'],['How ___ is this bag? — Fifty pounds.','much','old|many'],['What ___ is your car? — It is red.','colour || color','time|old'],['Where ___ my keys?','are','is|am'],['What time ___ it?','is','are|does'],['I am happy ___ it is Friday.','because','why|when'],['How ___ is the station? — Two kilometres.','far','much|old'],['Who ___ those women?','are','is|am']],
o:[['Где вокзал?','Where is the station'],['Кто тот мужчина?','Who is that man'],['Почему ты злишься?','Why are you angry'],['Когда твой день рождения?','When is your birthday'],['Сколько лет твоему сыну?','How old is your son'],['Сколько стоит эта сумка?','How much is this bag'],['Какого цвета твоя машина?','What colour is your car'],['Как твоя мама?','How is your mother'],['Я рад, потому что сегодня пятница.','I am happy because it is Friday'],['Какой у вас адрес?','What is your address']],
tx:{t:'At the station',s:`Excuse me, where is the information office? | Извините, где справочная?
It is near the big clock. | Она рядом с большими часами.
Thank you. When is the next train to York? | Спасибо. Когда следующий поезд до Йорка?
It is at quarter past three, from platform four. | В четверть четвёртого, с четвёртой платформы.
How much is a ticket? | Сколько стоит билет?
It is thirty pounds. How old is your son? | Тридцать фунтов. Сколько лет вашему сыну?
He is six. | Ему шесть.
Then his ticket is fifteen pounds. | Тогда его билет пятнадцать фунтов.
Why is the station so busy today? | Почему на вокзале сегодня так много людей?
Because it is Friday, and people are on holiday. | Потому что сегодня пятница, и у людей выходные.`,
q:[['Where is the information office?','near the clock','near the bank|on platform four'],['The train to York is at 3:15.','T'],['How much is the boy\'s ticket?','fifteen pounds','thirty pounds|six pounds'],['The boy is ten years old.','F'],['Why is the station busy?','because it is Friday','because it is Monday|because the train is late'],['What platform is it?','four','three|six']]},
wr:['Напиши пять вопросов новому знакомому: имя, откуда он, возраст, работа, любимая еда или цвет.','What is your name? Where are you from? How old are you? What is your job? What is your favourite food?'],
tk:[['When is your birthday?','Когда у тебя день рождения?','My birthday is in May. It is on the tenth of May.'],['What is your favourite colour?','Какой твой любимый цвет?','My favourite colour is green.'],['Where is your home?','Где твой дом?','My home is in Moscow, near a big park.']],
mu:['What…? Where…? Who…? (question words)','Why…? How…?']},

{after:'u5',id:'a3',lvl:'A1',ic:'🗓️',t:'Даты и погода',s:'in / on / at с датами, it is о погоде',
th:`<p>Месяцы и времена года — с <b>in</b>: in May, in summer, in 2024. Конкретный день — с <b>on</b>: on 5 May, on Monday.</p>
<p><b>Даты</b> читают порядковым числом: 5 May = the <b>fifth</b> of May. first (1-й), second (2-й), third (3-й), fourth, fifth… twentieth, twenty-first.</p>
<p><b>Погода</b> — всегда с <b>it is</b>:</p>
<p class="ex">It <b>is</b> cold. — Холодно.<br>It <b>is</b> sunny today. — Сегодня солнечно.<br>What <b>is</b> the weather <b>like</b>? — Какая погода?</p>
<p class="tip">💡 По-русски «Холодно» — одно слово, а в английском нужно подлежащее: <b>It is</b> cold. Месяцы и дни пишем с большой буквы.</p>`,
w:`January|январь|It is very cold in January.
March|март|Her birthday is in March.
June|июнь|The weather is nice in June.
August|август|We are on holiday in August.
September|сентябрь|School starts in September.
December|декабрь|My birthday is in December.
month|месяц|May is my favourite month.
year|год|This year is very good.
spring|весна|It is warm in spring.
summer|лето|It is hot in summer.
autumn|осень|It is rainy in autumn.
winter|зима|It is cold in winter.
weather|погода|What is the weather like today?
sunny|солнечно|It is sunny today.
rainy|дождливо|It is rainy in London.
cloudy|облачно|It is cloudy this morning.
windy|ветрено|It is windy today.
snow|снег|There is snow in winter.
warm|тёплый|It is warm in May.
date|дата|What is the date today?
first|первый|Today is the first of June.
second|второй|Monday is the second of March.
third|третий|My birthday is on the third of May.
season|время года|What is your favourite season?`,
g:[['My birthday is ___ May.','in','on|at'],['The party is ___ 5 June.','on','in|at'],['It is cold ___ winter.','in','on|at'],['___ is sunny today.','It','There|This'],['What is the weather ___?','like','how|is'],['She was born ___ 1995.','in','on|at'],['Today is the ___ of May. (3)','third','three|thirth'],['Today is the ___ of June. (1)','first','one|oneth'],['It ___ windy today.','is','are|has'],['The lesson is on Monday ___ nine o\'clock.','at','in|on'],['We are on holiday ___ August.','in','on|at'],['It is the ___ of March. (2)','second','two|twoth'],['What ___ the date today?','is','are|does'],['___ it cold in January? — Yes, very.','Is','Does|Are']],
o:[['Какая сегодня погода?','What is the weather like today'],['Зимой холодно.','It is cold in winter'],['Мой день рождения в декабре.','My birthday is in December'],['Сегодня солнечно и тепло.','It is sunny and warm today'],['Какое сегодня число?','What is the date today'],['Сегодня ветрено.','It is windy today'],['Осенью дождливо.','It is rainy in autumn'],['Моё любимое время года лето.','My favourite season is summer'],['Вечеринка пятого июня.','The party is on the fifth of June'],['Весной не жарко.','It is not hot in spring']],
tx:{t:'Four seasons',s:`My name is Olga and I am from Siberia. | Меня зовут Ольга, я из Сибири.
Winter is very long here. | Зима здесь очень длинная.
It is cold from November to March, and there is a lot of snow. | Холодно с ноября по март, и много снега.
Spring is short, but it is beautiful. | Весна короткая, но красивая.
In May it is warm and sunny. | В мае тепло и солнечно.
Summer is not long, but it is hot in July. | Лето недлинное, но в июле жарко.
My birthday is on the third of August. | Мой день рождения третьего августа.
Autumn is my favourite season. | Осень — моё любимое время года.
In September the trees are red and yellow. | В сентябре деревья красные и жёлтые.
In October it is rainy and windy, but I am happy at home with a cup of tea. | В октябре дождливо и ветрено, но мне хорошо дома с чашкой чая.`,
q:[['Winter in Siberia is short.','F'],['When is it warm and sunny?','in May','in March|in October'],['When is Olga\'s birthday?','3 August','3 July|8 March'],['What is her favourite season?','autumn','summer|spring'],['It is hot in July.','T'],['What is the weather like in October?','rainy and windy','sunny and warm|cold with snow']]},
wr:['Опиши погоду в своём городе в разное время года и назови любимое. 4–5 предложений.','In winter it is cold and there is a lot of snow. Spring is warm. In summer it is hot and sunny. In autumn it is rainy. My favourite season is summer.'],
tk:[['What is the weather like today?','Какая сегодня погода?','It is cloudy and a little cold.'],['What is your favourite season? Why?','Какое твоё любимое время года и почему?','My favourite season is spring, because it is warm and sunny.'],['When is your birthday?','Когда у тебя день рождения?','It is on the fifth of June.']],
mu:['it …  (it is cold / it is five o\'clock)','at / on / in (time)']},

{after:'u7',id:'a4',lvl:'A1',ic:'🗣️',t:'Задаём вопросы',s:'вопросы с do / does: Where do you…? What does he…?',
th:`<p>Схема одна на все вопросы в Present Simple:</p>
<table><tr><td>вопр. слово</td><td>do / does</td><td>кто</td><td>глагол</td></tr><tr><td>Where</td><td><b>do</b></td><td>you</td><td>live?</td></tr><tr><td>What time</td><td><b>does</b></td><td>he</td><td>get up?</td></tr><tr><td>—</td><td><b>Do</b></td><td>they</td><td>work?</td></tr></table>
<p>После <b>does</b> глагол <b>без -s</b>: What does she <b>want</b>? (не wants)</p>
<p>Если вопрос про того, <b>кто</b> делает, do не нужен: <b>Who lives</b> here? — Кто здесь живёт?</p>
<p>Предлог часто уходит в конец: Who do you work <b>with</b>? What music do you listen <b>to</b>?</p>
<p class="tip">💡 do — с обычными глаголами, am/is/are — без глагола: <b>Do</b> you work? но <b>Are</b> you busy?</p>`,
w:`which|который, какой (из)|Which bag do you want?
how often|как часто|How often do you cook?
how long|как долго|How long does the film last?
last|длиться|The lesson lasts an hour.
mean|значить|What does this word mean?
spell|произносить по буквам|How do you spell your name?
word|слово|I don't know this word.
say|говорить, сказать|How do you say this in English?
show|показывать|She shows me her photos.
tell|рассказать, сказать|Tell me about your job.
news|новости|Do you read the news?
sport|спорт|What sport do you like?
film|фильм|What films do you watch?
hobby|хобби|What is your hobby?
guest|гость|How many guests do you have?
believe|верить|Do you believe him?
remember|помнить|Do you remember my name?
close|закрываться|When does the shop close?
open|открываться|The bank opens at nine.
bus|автобус|Where does this bus go?
stop|останавливаться; остановка|Does the train stop here?
pay|платить|How do you pay for it?
cost|стоить|How much does it cost?
with|с (кем-то, чем-то)|Who do you live with?`,
g:[['Where ___ you live?','do','does|are'],['What ___ she want?','does','do|is'],['How much does it ___?','cost','costs|costing'],['What time does the bank ___?','open','opens|is open'],['___ lives here?','Who','Who does|Whom'],['What ___ this word mean?','does','do|is'],['Who do you live ___?','with','to|at'],['___ you busy?','Are','Do|Does'],['___ your brother like sport?','Does','Is|Do'],['How often ___ they cook?','do','does|are'],['How do you ___ your name? (по буквам)','spell','say|tell'],['What music do you listen ___?','to','at|for'],['Where ___ this bus go?','does','do|is'],['Who ___ English in your family? (speak)','speaks','speak|does speak']],
o:[['Где ты живёшь?','Where do you live'],['Сколько это стоит?','How much does it cost'],['Что значит это слово?','What does this word mean'],['Как часто ты готовишь?','How often do you cook'],['Во сколько закрывается магазин?','What time does the shop close'],['С кем ты живёшь?','Who do you live with'],['Кто здесь живёт?','Who lives here'],['Как это сказать по-английски?','How do you say this in English'],['Какой спорт любит твой брат?','What sport does your brother like'],['Ты помнишь моё имя?','Do you remember my name']],
tx:{t:'A new neighbour',s:`Hi! Do you live here? | Привет! Вы здесь живёте?
Yes, I do. I live on the second floor. | Да. Я живу на втором этаже.
I'm Nina. I'm new here. | Я Нина. Я здесь новенькая.
Nice to meet you, Nina. I'm Paul. Where do you work? | Приятно познакомиться, Нина. Я Пол. Где вы работаете?
I work in a hospital. I'm a nurse. | Я работаю в больнице. Я медсестра.
How do you go to work? | Как вы ездите на работу?
I don't have a car. Does the bus stop near here? | У меня нет машины. Автобус останавливается рядом?
Yes, the stop is in front of the bank. The bus comes every ten minutes. | Да, остановка перед банком. Автобус ходит каждые десять минут.
Great! And when does the shop close? | Отлично! А когда закрывается магазин?
It closes at ten, but on Sunday it closes at six. | Он закрывается в десять, а в воскресенье в шесть.`,
q:[['Where does Paul live?','on the second floor','on the first floor|in a hospital'],['What does Nina do?','She is a nurse','She is a doctor|She is a shop assistant'],['Nina goes to work by car.','F'],['How often does the bus come?','every ten minutes','every hour|at ten'],['Where is the bus stop?','in front of the bank','next to the shop|behind the house'],['On Sunday the shop closes at six.','T']]},
wr:['Напиши 6 вопросов для интервью с интересным человеком: где живёт, что любит, во сколько встаёт, с кем работает…','Where do you live? What time do you get up? What do you do in the evening? Who do you work with? How often do you travel? What music do you listen to?'],
tk:[['How often do you do sport?','Как часто ты занимаешься спортом?','I do sport three times a week. I go to the gym.'],['What films do you like?','Какие фильмы ты любишь?','I like old comedies. I watch them with my family.'],['Who do you live with?','С кем ты живёшь?','I live with my wife and our son.']],
mu:['Do you…? (present simple questions)','What / Which / How…?']},

{after:'a4',id:'a5',lvl:'A1',ic:'🔁',t:'Как часто?',s:'always, usually, sometimes, never; once a week',
th:`<p>Слова частоты показывают, как часто что-то происходит:</p>
<table><tr><td><b>always</b></td><td>100%</td><td>всегда</td></tr><tr><td><b>usually</b></td><td>80%</td><td>обычно</td></tr><tr><td><b>often</b></td><td>60%</td><td>часто</td></tr><tr><td><b>sometimes</b></td><td>40%</td><td>иногда</td></tr><tr><td><b>rarely</b></td><td>10%</td><td>редко</td></tr><tr><td><b>never</b></td><td>0%</td><td>никогда</td></tr></table>
<p><b>Место</b>: перед обычным глаголом, но <b>после</b> am / is / are.</p>
<p class="ex">I <b>always get up</b> early. — Я всегда рано встаю.<br>She <b>is always</b> late. — Она всегда опаздывает.</p>
<p>С never второе отрицание не нужно: I <b>never</b> drink coffee (не I don't never).</p>
<p>Сколько раз: <b>once</b> a week (раз), <b>twice</b> a day (два раза), <b>three times</b> a month. Ставим в конец.</p>`,
w:`always|всегда|I always drink tea in the morning.
sometimes|иногда|We sometimes eat in a café.
rarely|редко|He rarely watches TV.
never|никогда|She never eats meat.
once|один раз|I go to the gym once a week.
twice|два раза|I clean my teeth twice a day.
three times|три раза|We meet three times a month.
brush|чистить (щёткой)|I brush my hair every morning.
teeth|зубы|Children brush their teeth twice a day.
gym|спортзал|He often goes to the gym.
café|кафе|We have lunch in a café.
cinema|кинотеатр|They go to the cinema once a month.
restaurant|ресторан|We rarely eat in a restaurant.
park|парк|I often walk in the park.
shower|душ|I have a shower every evening.
do the shopping|ходить за покупками|We do the shopping on Saturday.
do homework|делать домашнее задание|My son always does homework after dinner.
make|делать, готовить|I usually make breakfast.
phone|звонить|I phone my mother every day.
smoke|курить|He never smokes.
exercise|упражнения, зарядка|I do exercise every morning.
alone|один, в одиночку|She never eats alone.
before|до, перед|I read before bed.
after|после|We walk after dinner.`,
g:[['I ___ get up early. (всегда)','always','never|am always'],['She ___ late. (is / always)','is always','always is|is always be'],['He never ___ coffee. (drink)','drinks','drink|doesn\'t drink'],['We go to the cinema ___ a month. (один раз)','once','one|first'],['I brush my teeth ___ a day. (два раза)','twice','two|second'],['How ___ do you exercise?','often','much|many'],['They ___ usually busy on Monday.','are','do|is'],['I ___ eat meat. (никогда)','never','don\'t never|not'],['He goes to the gym three ___ a week.','times','time|days'],['My boss ___ angry. (is / never)','is never','never is|isn\'t never'],['We ___ walk after dinner. (иногда)','sometimes','once|are sometimes'],['She usually ___ breakfast at seven. (have)','has','have|is having'],['Does he ___ watch TV? (часто)','often','oftens|is often'],['I read ___ bed. (перед)','before','after|between']],
o:[['Я всегда пью чай утром.','I always drink tea in the morning'],['Он никогда не курит.','He never smokes'],['Она всегда занята.','She is always busy'],['Мы ходим в кино раз в месяц.','We go to the cinema once a month'],['Я иногда готовлю ужин.','I sometimes cook dinner'],['Как часто ты ходишь в спортзал?','How often do you go to the gym'],['Он редко смотрит телевизор.','He rarely watches TV'],['Мы обычно гуляем после ужина.','We usually walk after dinner'],['Я чищу зубы два раза в день.','I brush my teeth twice a day'],['Они часто едят в кафе.','They often eat in a café']],
tx:{t:'Healthy Harry',s:`Harry is sixty-five, but he looks very young. | Гарри шестьдесят пять, но он выглядит очень молодо.
He always gets up at six and does exercise. | Он всегда встаёт в шесть и делает зарядку.
He usually has fruit and eggs for breakfast. | На завтрак он обычно ест фрукты и яйца.
He never smokes and he rarely eats meat. | Он никогда не курит и редко ест мясо.
Twice a week he swims, and on Saturday he plays tennis with his son. | Два раза в неделю он плавает, а в субботу играет в теннис с сыном.
He doesn't watch TV every day. | Он смотрит телевизор не каждый день.
In the evening he often walks in the park with his dog. | Вечером он часто гуляет в парке с собакой.
He sometimes eats ice cream, but only once a month. | Иногда он ест мороженое, но только раз в месяц.
He always goes to bed at nine. | Он всегда ложится спать в девять.
His doctor always says: «Harry, you are my favourite patient.» | Его врач всегда говорит: «Гарри, вы мой любимый пациент».`,
q:[['What time does Harry get up?','at six','at nine|at ten'],['Harry eats a lot of meat.','F'],['How often does he swim?','twice a week','once a week|every day'],['Who does he play tennis with?','his son','his doctor|his dog'],['He often walks in the park in the evening.','T'],['How often does he eat ice cream?','once a month','never|twice a week']]},
wr:['Напиши о своих привычках: что ты делаешь всегда, обычно, иногда и никогда. 5 предложений.','I always have breakfast at home. I usually go to work by bus. I sometimes cook dinner. I go to the gym twice a week. I never drink coffee in the evening.'],
tk:[['What do you always do in the morning?','Что ты всегда делаешь утром?','I always have a shower and drink a cup of tea.'],['What do you never eat?','Чего ты никогда не ешь?','I never eat fish. I don\'t like it.'],['How often do you see your parents?','Как часто ты видишь родителей?','I see them once a week, usually on Sunday.']],
mu:['always / usually / often etc. (word order 1)','every day, once a week']},

{after:'u8',id:'a6',lvl:'A1',ic:'❤️',t:'Нравится и не нравится',s:'like / love / hate + -ing; me, him, her, them',
th:`<p>После like, love, enjoy, hate ставим глагол с <b>-ing</b>:</p>
<p class="ex">I <b>like cooking</b>. — Мне нравится готовить.<br>She <b>hates getting up</b> early. — Она терпеть не может рано вставать.</p>
<p>После глагола и предлога нужны другие местоимения:</p>
<table><tr><td>I → <b>me</b></td><td>he → <b>him</b></td><td>we → <b>us</b></td></tr><tr><td>you → <b>you</b></td><td>she → <b>her</b></td><td>they → <b>them</b></td></tr><tr><td></td><td>it → <b>it</b></td><td></td></tr></table>
<p class="ex">I know <b>him</b>. Call <b>me</b>. This is for <b>them</b>.</p>
<p>Согласиться: I like tea. — <b>Me too</b>. (Я тоже.) I don't like tea. — <b>Me neither</b>. (Я тоже нет.)</p>
<p class="tip">💡 «Мне нравится» — не Me like, а <b>I like</b>.</p>`,
w:`enjoy|наслаждаться, получать удовольствие|I enjoy reading.
cooking|готовка|She likes cooking.
swimming|плавание|We love swimming in the sea.
shopping|покупки|He hates shopping.
dancing|танцы|They enjoy dancing.
reading|чтение|Reading is my hobby.
me|меня, мне|Call me in the evening.
him|его, ему|I know him.
her|её, ей|We like her.
us|нас, нам|Come with us!
them|их, им|I love them.
me too|я тоже|I like pizza. — Me too.
boring|скучный|This film is boring.
funny|смешной|He is very funny.
great|отличный|It is a great book.
terrible|ужасный|The weather is terrible.
song|песня|I love this song.
singer|певец, певица|She is my favourite singer.
game|игра|The children enjoy this game.
sweet|сладкий|This tea is too sweet.
really|действительно, очень|I really like your house.
present|подарок|This present is for you.
photo|фотография|Show me the photo.
because of|из-за|I like spring because of the flowers.`,
g:[['I like ___. (cook)','cooking','cook|cooks'],['She hates ___ up early. (get)','getting','get|gets'],['I know ___. (он)','him','he|his'],['This present is for ___. (она)','her','she|hers'],['Come with ___! (мы)','us','we|our'],['My children are great. I love ___.','them','they|their'],['Do you ___ dancing?','like','likes|liking'],['Call ___ tomorrow. (я)','me','I|my'],['I like pizza. — Me ___.','too','neither|also'],['He enjoys ___. (swim)','swimming','swiming|swim'],['Where is my phone? I can\'t find ___.','it','its|him'],['She ___ me. (like)','likes','like|is like'],['We don\'t like ___ TV. (watch)','watching','watch|watches'],['Look at ___! They are dancing.','them','they|him']],
o:[['Мне нравится готовить.','I like cooking'],['Она терпеть не может ходить по магазинам.','She hates shopping'],['Ты его знаешь?','Do you know him'],['Этот подарок для тебя.','This present is for you'],['Позвони мне завтра.','Call me tomorrow'],['Мы любим плавать в море.','We love swimming in the sea'],['Пойдём с нами.','Come with us'],['Мне очень нравится эта песня.','I really like this song'],['Он не любит рано вставать.','He does not like getting up early'],['Я их не понимаю.','I do not understand them']],
tx:{t:'The perfect present',s:`Tomorrow is my sister's birthday, and I don't have a present for her. | Завтра день рождения моей сестры, а у меня нет для неё подарка.
She loves reading, but she has a lot of books. | Она любит читать, но у неё очень много книг.
She likes music, but I don't know her favourite singer. | Она любит музыку, но я не знаю её любимого певца.
I ask my brother, and he says: «Give her a cat!» | Я спрашиваю брата, и он говорит: «Подари ей кошку!»
But her husband hates cats. | Но её муж терпеть не может кошек.
My mother says: «She enjoys cooking. Buy her a cookbook.» | Мама говорит: «Ей нравится готовить. Купи ей кулинарную книгу».
That is a book again! | Это снова книга!
Then I have an idea. | Потом у меня появляется идея.
My sister loves us, and she loves photos. | Сестра любит нас и любит фотографии.
So I make a big picture of all our family for her. | И я делаю для неё большую фотографию всей нашей семьи.
She looks at it, smiles and says: «I really love it!» | Она смотрит на неё, улыбается и говорит: «Мне очень нравится!»`,
q:[['Whose birthday is it?','his sister\'s','his mother\'s|his brother\'s'],['Who hates cats?','the sister\'s husband','the brother|the mother'],['The sister doesn\'t have any books.','F'],['What does she enjoy doing?','cooking','dancing|shopping'],['What is the present?','a family photo','a cat|a cookbook'],['She likes the present.','T']]},
wr:['Напиши, что ты любишь и чего не любишь делать. Используй like / love / hate + -ing. 5 предложений.','I love reading in the evening. I like cooking for my friends. I don\'t like getting up early. I hate shopping at the weekend. My brother likes football, but I don\'t like it.'],
tk:[['What do you like doing at the weekend?','Что ты любишь делать на выходных?','I like meeting my friends and watching films with them.'],['What do you hate doing?','Что ты терпеть не можешь делать?','I hate cleaning the kitchen.'],['Who is your favourite singer? Why do you like him or her?','Кто твой любимый певец и чем он нравится?','I like Adele. Her songs are beautiful and sad.']],
mu:['enjoy / mind / stop + -ing','I/me, he/him, they/them etc.']},

{after:'u9',id:'a7',lvl:'A1',ic:'🧭',t:'В городе',s:'Go straight! Don\'t stop! Let\'s go!',
th:`<p><b>Просьба или команда</b> — просто глагол без подлежащего: <b>Turn</b> left. <b>Open</b> the window, please.</p>
<p><b>Нельзя, не надо</b> — <b>Don't</b> + глагол: <b>Don't worry</b>. Don't be late!</p>
<p><b>Let's</b> + глагол — «давай(те)»: <b>Let's go</b> home. Не надо — <b>Let's not</b> go.</p>
<p><b>Как объяснить дорогу</b>:</p>
<p class="ex">Go <b>straight</b>. — Идите прямо.<br>Turn <b>left</b> / <b>right</b>. — Поверните налево / направо.<br>It's <b>opposite</b> the bank. — Это напротив банка.<br>It's <b>on the corner</b>. — Это на углу.</p>
<p class="tip">💡 please делает команду вежливой: Sit down, <b>please</b>.</p>`,
w:`turn|поворачивать|Turn left at the bank.
left|налево, левый|The café is on the left.
right|направо, правый|Turn right here.
straight|прямо|Go straight and then turn left.
corner|угол|The shop is on the corner.
opposite|напротив|The park is opposite the school.
cross|переходить|Cross the road here.
road|дорога|This road is long.
street|улица|Our street is quiet.
map|карта|Look at the map.
museum|музей|The museum is closed today.
chemist's|аптека|Is there a chemist's near here?
supermarket|супермаркет|The supermarket is next to my house.
post office|почта|The post office opens at nine.
airport|аэропорт|How far is the airport?
hotel|отель|Our hotel is opposite the station.
square|площадь|There is a big square in the city.
traffic lights|светофор|Stop at the traffic lights.
minute|минута|It is five minutes on foot.
on foot|пешком|We go to school on foot.
worry|беспокоиться|Don't worry, it is near.
careful|осторожный|Be careful on the road!
lost|заблудившийся|Excuse me, I am lost.
hurry|спешить|Hurry, the bus is here!`,
g:[['___ left at the bank.','Turn','Turns|Turning'],['___ worry!','Don\'t || Do not','Not|No'],['___ go to the park! (давай)','Let\'s || Let us','Let|Lets to'],['___ careful!','Be','Are|Is'],['Don\'t ___ late.','be','are|is'],['Go ___ and turn right. (прямо)','straight','left|street'],['The bank is ___ the hotel. (напротив)','opposite','between|corner'],['The café is ___ the corner.','on','in|at'],['Stop ___ the traffic lights.','at','in|under'],['We go there ___ foot.','on','by|with'],['___ the window, please. (открой)','Open','Opens|To open'],['Let\'s ___ a taxi. (take)','take','takes|to take'],['Is ___ a museum near here?','there','it|this'],['The shop is on the ___. (слева)','left','straight|corner']],
o:[['Поверните налево у банка.','Turn left at the bank'],['Идите прямо.','Go straight'],['Не беспокойся.','Do not worry'],['Давай пойдём в музей.','Let\'s go to the museum'],['Здесь рядом есть аптека?','Is there a chemist\'s near here'],['Отель напротив вокзала.','The hotel is opposite the station'],['Будь осторожен.','Be careful'],['Не опаздывай.','Do not be late'],['Магазин на углу.','The shop is on the corner'],['Это пять минут пешком.','It is five minutes on foot']],
tx:{t:'Where is the hotel?',s:`Excuse me, we are lost. Where is the Green Hotel? | Извините, мы заблудились. Где отель «Грин»?
Don't worry, it isn't far. | Не беспокойтесь, это недалеко.
Go straight to the traffic lights and turn right. | Идите прямо до светофора и поверните направо.
Then cross the square. | Потом перейдите площадь.
There is a big museum on the left. | Слева будет большой музей.
Don't turn there, go straight. | Там не поворачивайте, идите прямо.
The hotel is opposite the post office, on the corner. | Отель напротив почты, на углу.
Is there a café near the hotel? | А рядом с отелем есть кафе?
Yes, there is a very good one next to it. Try the apple cake! | Да, рядом очень хорошее. Попробуйте яблочный пирог!
How long does it take on foot? | Сколько идти пешком?
Ten minutes. But hurry, it is starting to rain. | Десять минут. Но поспешите, начинается дождь.
Thank you! Let's go, Mark. | Спасибо! Пойдём, Марк.`,
q:[['Where do they need to turn right?','at the traffic lights','at the museum|at the square'],['The museum is on the left.','T'],['What is opposite the hotel?','the post office','the bank|the café'],['How long does it take?','ten minutes','five minutes|half an hour'],['There isn\'t a café near the hotel.','F'],['Why do they need to hurry?','because of the rain','because the hotel closes|because it is late']]},
wr:['Объясни другу дорогу от остановки или метро до твоего дома. 4–5 коротких команд.','Go straight from the bus stop. Turn left at the supermarket. Don\'t cross the road. My house is opposite the school. It is five minutes on foot.'],
tk:[['Where is the nearest shop? How do I get there?','Где ближайший магазин и как туда пройти?','Go straight and turn right at the bank. The shop is on the corner.'],['What places are there near your home?','Какие места есть рядом с твоим домом?','There is a park, a school and a big supermarket.'],['What should a tourist see in your city?','Что туристу посмотреть в твоём городе?','Go to the old square and visit the museum. Don\'t forget your camera.']],
mu:['Do this! Don\'t do that! Let\'s do this!','next to, opposite, behind (places)']},

{after:'u10',id:'a8',lvl:'A1',ic:'🛍️',t:'Просьбы и покупки',s:'Can I…? Could you…? I\'d like…',
th:`<p><b>Попросить разрешения или вещь</b>: <b>Can I</b> have a coffee, please? <b>Can I</b> sit here?</p>
<p><b>Попросить кого-то сделать</b>: <b>Can you</b> help me? Вежливее — <b>Could you</b> help me, please?</p>
<p><b>I'd like</b> (= I would like) — вежливое «я хотел бы». После него <b>to</b> + глагол или вещь:</p>
<p class="ex"><b>I'd like</b> a cup of tea. — Я бы хотел чашку чая.<br><b>I'd like to</b> pay. — Я хотел бы заплатить.</p>
<p>Предложить: <b>Would you like</b> some tea? — Yes, please. / No, thank you.</p>
<p class="tip">💡 I want в магазине звучит грубовато. <b>I'd like</b> — то, что нужно. Не путай: I <b>like</b> tea (люблю вообще) — I<b>'d like</b> tea (хочу сейчас).</p>`,
w:`could|мог бы|Could you help me, please?
would like|хотел бы|I would like a cup of tea.
menu|меню|Can I see the menu, please?
bill|счёт|Can we have the bill, please?
order|заказывать; заказ|Are you ready to order?
size|размер|What size are you?
try on|примерять|Can I try on this dress?
cash|наличные|Can I pay in cash?
by card|картой|I would like to pay by card.
change|сдача|Here is your change.
customer|покупатель|The customer is always right.
buy|покупать|I want to buy a new bag.
sell|продавать|Do you sell umbrellas?
borrow|взять на время|Can I borrow your pen?
give|давать|Could you give me that cup?
bring|приносить|Could you bring some water?
repeat|повторить|Could you repeat that, please?
slowly|медленно|Could you speak slowly?
cake|торт, пирожное|I would like a piece of cake.
a piece of|кусок|Can I have a piece of bread?
a glass of|стакан|I would like a glass of juice.
anything else|что-нибудь ещё|Would you like anything else?
sure|конечно|Can I sit here? — Sure.
medium|средний|I'd like a medium coffee.`,
g:[['___ I have a coffee, please?','Can || Could || May','Do|Am'],['Could you ___ me? (help)','help','helps|to help'],['I\'d like ___ pay by card.','to','for|—'],['___ you like some tea?','Would','Do|Can'],['I ___ like a glass of water, please. (вежливо)','would || \'d','do|am'],['Can I pay ___ cash?','in','by|with'],['Can I pay ___ card?','by','in|on'],['Would you like a cake? — Yes, ___.','please','thank|sure you'],['Could you ___ slowly, please? (speak)','speak','speaks|speaking'],['Can I try ___ this shirt?','on','in|at'],['I\'d like a ___ of cake.','piece','glass|bottle'],['Can we ___ the bill, please?','have','has|to have'],['Can I ___ your pen? (взять на время)','borrow','give|sell'],['She ___ like to see the menu.','would || \'d','is|does']],
o:[['Можно мне меню, пожалуйста?','Can I have the menu please'],['Не могли бы вы мне помочь?','Could you help me'],['Я хотел бы стакан сока.','I would like a glass of juice'],['Можно заплатить картой?','Can I pay by card'],['Хотите чая?','Would you like some tea'],['Не могли бы вы говорить медленно?','Could you speak slowly'],['Можно примерить это платье?','Can I try on this dress'],['Можно счёт, пожалуйста?','Can we have the bill please'],['Вы продаёте зонты?','Do you sell umbrellas'],['Я хотел бы купить сумку.','I would like to buy a bag']],
tx:{t:'A coat for Anna',s:`Good afternoon. Can I help you? | Добрый день. Вам помочь?
Yes, please. I'd like to buy a warm coat. | Да, пожалуйста. Я хотела бы купить тёплое пальто.
What size are you? | Какой у вас размер?
I think I'm a medium. | Думаю, средний.
Would you like black or brown? | Вам чёрное или коричневое?
Could you show me the brown one? | Не могли бы вы показать коричневое?
Sure. Here you are. | Конечно. Пожалуйста.
Can I try it on? | Можно его примерить?
Of course. The mirror is behind you. | Конечно. Зеркало у вас за спиной.
It's beautiful, but it's a little big. Do you have a small? | Красивое, но немного велико. У вас есть маленький размер?
Yes, we do. This one is eighty pounds. | Да, есть. Это стоит восемьдесят фунтов.
Great, I'd like this one. Can I pay by card? | Отлично, я возьму это. Можно картой?`,
q:[['What would Anna like to buy?','a coat','a dress|a bag'],['What colour does she want to see?','brown','black|white'],['The medium coat is too small for her.','F'],['Where is the mirror?','behind her','next to the door|on the left'],['How much is the coat?','eighty pounds','eighteen pounds|fifty pounds'],['Anna wants to pay by card.','T']]},
wr:['Напиши короткий разговор в кафе: ты заказываешь еду и просишь счёт. 5–6 фраз.','Good evening. Can I see the menu, please? I\'d like some soup and a glass of juice. Could you bring some bread? Thank you. Can I have the bill, please? I\'d like to pay by card.'],
tk:[['You are in a café. What would you like?','Ты в кафе. Что ты хотел бы?','I\'d like a medium coffee and a piece of chocolate cake, please.'],['Ask me for help in a shop.','Попроси меня помочь в магазине.','Excuse me, could you help me? I\'d like to try on this shirt.'],['How do you usually pay: in cash or by card?','Как ты обычно платишь: наличными или картой?','I usually pay by card, because it is fast.']],
mu:['Can I…? Can you…? (requests)','Would you like…? I\'d like…']},

{after:'u11',id:'a9',lvl:'A1',ic:'⚖️',t:'Обычно или сейчас',s:'Present Simple и Present Continuous: I work / I\'m working',
th:`<table><tr><td></td><td><b>I work</b></td><td><b>I am working</b></td></tr><tr><td>Когда</td><td>обычно, всегда</td><td>прямо сейчас, временно</td></tr><tr><td>Слова</td><td>every day, usually, often</td><td>now, at the moment, today</td></tr></table>
<p class="ex">I usually <b>drink</b> tea, but today I <b>am drinking</b> coffee. — Обычно я пью чай, но сегодня пью кофе.</p>
<p>Эти глаголы почти никогда не бывают с -ing: <b>know, want, like, love, need, understand, remember, believe, have</b> (= иметь).</p>
<p class="ex">I <b>want</b> some water now. (не I am wanting)</p>
<p class="tip">💡 What <b>do</b> you <b>do</b>? — Кем ты работаешь? What <b>are</b> you <b>doing</b>? — Что ты сейчас делаешь?</p>`,
w:`today|сегодня|I am working at home today.
this week|на этой неделе|She is staying with us this week.
right now|прямо сейчас|We are having dinner right now.
normally|обычно|I normally work in the office.
stay|оставаться, гостить|He is staying in a hotel.
taxi|такси|They are taking a taxi.
train|поезд|I usually go by train.
meeting|собрание, встреча|She is in a meeting at the moment.
project|проект|We are working on a new project.
colleague|коллега|My colleague is on holiday.
message|сообщение|I am writing a message.
kitchen|кухня|He is cooking in the kitchen.
noise|шум|What is that noise?
quiet|тихий|The office is quiet today.
relax|отдыхать, расслабляться|I am relaxing on the sofa.
paint|красить, рисовать красками|They are painting the wall.
move|двигаться; переезжать|The bus is not moving.
visit|навещать, посещать|We are visiting my grandmother.
look for|искать|I am looking for my keys.
wait for|ждать (кого-то)|Who are you waiting for?
still|всё ещё|Are you still working?
ill|больной|He is ill, so he is staying at home.
so|поэтому|I am tired, so I am going home.
but|но|I like coffee, but I am drinking tea now.`,
g:[['I usually ___ tea. (drink)','drink','am drinking|drinks'],['Today I ___ coffee. (drink)','am drinking || \'m drinking','drink|drinks'],['She ___ in a bank. It is her job. (work)','works','is working|work'],['Look! It ___. (snow)','is snowing','snows|snow'],['I ___ some water now. (want)','want','am wanting|wants'],['What ___ you doing?','are','do|is'],['What ___ you do? — I am a teacher.','do','are|does'],['He is ill, so he ___ at home this week. (stay)','is staying','stays|stay'],['We ___ dinner right now. (have)','are having','have|has'],['I ___ understand this word.','don\'t || do not','am not|doesn\'t'],['They normally ___ by train. (go)','go','are going|goes'],['Who are you waiting ___?','for','to|at'],['___ you know that man?','Do','Are|Is'],['She ___ for her keys now. (look)','is looking','looks|look']],
o:[['Обычно я пью чай, но сегодня пью кофе.','I usually drink tea but today I am drinking coffee'],['Что ты сейчас делаешь?','What are you doing now'],['Кем ты работаешь?','What do you do'],['Я ищу ключи.','I am looking for my keys'],['Я хочу воды.','I want some water'],['Он сегодня работает дома.','He is working at home today'],['Она обычно ездит на поезде.','She usually goes by train'],['Ты всё ещё работаешь?','Are you still working'],['Кого ты ждёшь?','Who are you waiting for'],['Я не понимаю этот вопрос.','I do not understand this question']],
tx:{t:'An unusual Monday',s:`Today is Monday, but it is not a normal day for Daniel. | Сегодня понедельник, но для Дэниела это необычный день.
He normally gets up at seven and goes to the office by train. | Обычно он встаёт в семь и едет в офис на поезде.
He usually has lunch with his colleagues. | Обычно он обедает с коллегами.
Today he isn't working. | Сегодня он не работает.
He is sitting on a beach in Spain and he is eating ice cream. | Он сидит на пляже в Испании и ест мороженое.
His wife is swimming, and the children are playing with a ball. | Его жена плавает, а дети играют с мячом.
Daniel's phone is ringing. | Звонит телефон Дэниела.
It is his boss. | Это начальник.
«Hello, Daniel! Are you busy? What are you doing?» | «Привет, Дэниел! Ты занят? Что делаешь?»
«I'm working on a very important project», says Daniel, and he is smiling. | «Я работаю над очень важным проектом», — говорит Дэниел и улыбается.
He looks at his ice cream and turns off the phone. | Он смотрит на мороженое и выключает телефон.`,
q:[['How does Daniel normally go to work?','by train','by car|on foot'],['Today Daniel is in the office.','F'],['What is his wife doing?','She is swimming','She is playing|She is sleeping'],['Who is calling him?','his boss','his wife|his colleague'],['What is his «important project»?','ice cream','a new office|a train'],['He usually has lunch with his colleagues.','T']]},
wr:['Сравни обычный день и сегодняшний: что ты обычно делаешь и что делаешь сейчас. 4–5 предложений.','I usually work in the office, but today I am working at home. I normally have lunch at one. Now I am drinking tea and writing this text. My brother is watching TV.'],
tk:[['What are you doing now, and what do you usually do at this time?','Что ты делаешь сейчас и что обычно делаешь в это время?','Now I am learning English. At this time I usually watch a film.'],['What are you working on this week?','Над чем ты работаешь на этой неделе?','This week I am working on a new project.'],['What do you want to eat right now?','Что ты хочешь съесть прямо сейчас?','I want a big pizza with cheese.']],
mu:['I am doing (present continuous) and I do (present simple)']}
);
