// Вкладка «Видео»: отрывки из фильмов на официальных каналах YouTube и задания к ним.
// Самих роликов и реплик в приложении нет: только ссылка на встроенный плеер и вопросы, написанные своими словами.
// a, b — начало и конец отрывка в секундах; w — слова; f — выражение [фраза, перевод, секунда]; say — устное задание [вопрос, перевод, образец]
// вопросы: ['mc',вопрос,варианты,номер,пояснение,секунда] ['gap',фраза с ___,'ответ|вариант',пояснение,секунда] ['tf',утверждение,'TRUE'/'FALSE',пояснение,секунда]
'use strict';
const VID=[
{id:'truman',yt:'MdwuW8n3JYA',t:'Шоу Трумана',en:'The Truman Show',y:1998,lv:'A2',a:0,b:140,d:'Обычное утро Трумана: соседи, радио, газетный киоск.',
w:[['neighbour','сосед'],['aircraft','самолёт'],['to be hurt','пострадать'],['to calm down','успокоиться'],['wife','жена']],f:['Catch you later.','Увидимся позже.',108],
q:[
['mc','What does Truman do first?',['He says hello to his neighbours.','He calls his boss.','He washes his car.'],0,'Он здоровается с соседями через дорогу.',1],
['mc','What is the news on the radio about?',['a road accident','a plane that lost some parts','a storm near the town'],1,'Aircraft in trouble: от самолёта отвалились детали.',64],
['tf','Some people were hurt.','FALSE','Luckily, no one… — к счастью, никто не пострадал.',70],
['tf','Truman wants to fly somewhere soon.','FALSE','На вопрос о полёте он отвечает коротким nope, то есть «нет».',76],
['gap','The man on the radio wants to calm people with his ___.','music','Он предлагает забыть о полётах и послушать музыку.',80],
['mc','Who does Truman buy a magazine for?',['for himself','for his neighbour','for his wife'],2,'Журнал о моде любит его жена.',99],
['mc','Truman meets two men. What do they say about the day?',['It is cold.','It is beautiful.','It is too long.'],1,'Beautiful day — обычная фраза, чтобы начать разговор.',124]],
say:['Describe your usual morning. Who do you meet?','Опиши своё обычное утро. Кого ты встречаешь?','I usually get up at seven and have breakfast. On my way to work I meet my neighbour and we talk about the weather. Then I buy a coffee.']},

{id:'paddington',yt:'sCgnuhb45ik',t:'Приключения Паддингтона',en:'Paddington',y:2014,lv:'A2',a:0,b:130,d:'Семья Браунов встречает на вокзале медвежонка. Британское произношение.',
w:[['wool','шерсть'],['an accident','несчастный случай'],['an aunt','тётя'],['retired','на пенсии'],['a lifeboat','спасательная шлюпка'],['a bin','мусорный бак'],['rare','редкий']],f:['If you’re sure it’s no trouble.','Если это точно вас не затруднит.',121],
q:[
['gap','The family has just been to a museum about ___.','wool','Они «многое узнали о шерсти».',9],
['gap','Mr Brown says that ___ per cent of children’s accidents start with jumping.','7|seven','Seven per cent: он любит пугать цифрами.',25],
['mc','What does Jonathan want to be?',['a doctor','an astronaut','a sailor'],1,'Прыжки нужны ему, чтобы стать astronaut.',30],
['mc','What does Mr Brown think when he sees the bear?',['It is dangerous.','It is lost.','It is probably selling something.'],2,'Он думает, что медведь что-то продаёт.',36],
['mc','What happened to the bear’s parents?',['They died when he was small.','They live in London.','They are looking for him.'],0,'Они умерли, когда он был маленьким.',86],
['gap','His aunt lives in a home for retired ___.','bears','Тётя в доме для медведей на пенсии, в Перу.',90],
['mc','How did he get to England?',['by plane','in a lifeboat','by train'],1,'Он спрятался в спасательной шлюпке.',97],
['mc','Where is he going to sleep?',['on a bench','in a hotel','in a bin'],2,'Он показывает на мусорный бак.',110],
['tf','The family agrees to help him.','TRUE','Мама предлагает найти ему помощь, и он вежливо соглашается.',118]],
say:['You meet a person who is lost in your city. What do you say and do?','Ты встречаешь человека, который заблудился. Что ты скажешь и сделаешь?','I would ask if he needs help. Then I would show him the way on my phone. If it is not far, I would walk there with him.']},

{id:'groundhog',yt:'hQCG2AwzTxA',t:'День сурка',en:'Groundhog Day',y:1993,lv:'A2',a:24,b:135,d:'Фил просыпается и понимает, что вчерашний день повторяется.',
w:[['yesterday','вчера'],['a blizzard','метель'],['a chance','вероятность'],['departure','отъезд'],['to check out','выехать из гостиницы']],f:['Did you sleep well?','Вы хорошо спали?',78],
q:[
['mc','What does Phil feel when he talks to the man in the corridor?',['They have had this conversation before.','The man is angry with him.','He knows the man from school.'],0,'Он спрашивает, не делали ли они это вчера.',30],
['gap','The man tells him that today is ___ 2nd.','February','Второе февраля, День сурка.',44],
['mc','What does the woman at breakfast ask first?',['what he wants to eat','how he slept','when he arrived'],1,'Хорошо ли он спал.',76],
['mc','What does Phil drink?',['tea','orange juice','coffee'],2,'Он просит кофе, да ещё двойной.',82],
['gap','The woman has heard that there may be a ___.','blizzard|snowstorm','Говорят о метели: blizzard.',88],
['mc','She says she can ask the kitchen about déjà vu. Why is it funny?',['She thinks it is something to eat or drink.','She has it every day.','She does not like cooking.'],0,'Она приняла déjà vu за блюдо.',93],
['gap','At first Phil says the chance of leaving is ___ per cent.','80|eighty','Сначала 80, потом он уточняет: 75–80.',106],
['mc','Where are all the people in the street going?',['to work','to a festival','to the station'],1,'На праздник: сегодня День сурка.',120]],
say:['Imagine you live the same day again and again. What would you do?','Представь, что один и тот же день повторяется. Что бы ты делал?','At first I would be scared. Then I would learn something new every day, for example, to play the piano. I would also help people, because I would know what is going to happen.']},

{id:'terminal',yt:'wieg1g87EtA',t:'Терминал',en:'The Terminal',y:2004,lv:'A2',a:5,b:135,d:'Виктор много месяцев жил в аэропорту. Сегодня он идёт к выходу.',
w:[['to leave','уходить'],['luck','удача'],['feet','ступни'],['to secure','перекрыть, обезопасить'],['to arrest','арестовать']],f:['Take it easy.','Спокойно, полегче.',87],
q:[
['mc','What news do the airport workers tell each other?',['Viktor is ill.','Viktor is leaving.','Viktor has a new job.'],1,'Новость передают друг другу: Виктор уходит.',8],
['gap','One worker gives him a small blue toy for good ___.','luck','Игрушка на удачу.',43],
['gap','Another present will keep his ___ warm.','feet','Обувь, чтобы ногам было тепло.',50],
['tf','The people who work in the airport are angry with Viktor.','FALSE','Наоборот: дарят подарки и желают удачи.',43],
['mc','What city is behind the doors?',['Boston','Washington','New York'],2,'Офицер говорит, куда ведут эти двери.',92],
['mc','What is the weather like outside?',['It is snowing.','It is sunny.','It is raining.'],0,'В городе идёт снег, поэтому ему понадобится тёплая одежда.',109],
['mc','What order do we hear after that?',['to call a taxi','to arrest him','to open the gate'],1,'Начальник кричит, чтобы Виктора арестовали.',126]],
say:['Tell me about a time when you had to wait for a long time.','Расскажи, как тебе пришлось долго ждать.','Last winter my flight was late. I waited at the airport for six hours. I read a book and talked to other passengers. In the end I was very tired.']},

{id:'happyness',yt:'UZb2NOHPA2A',t:'В погоне за счастьем',en:'The Pursuit of Happyness',y:2006,lv:'B1',a:0,b:101,d:'Отец и сын на баскетбольной площадке. Разговор о мечте.',
w:[['below average','ниже среднего'],['to excel at','отлично справляться с'],['ultimately','в конечном счёте'],['a dream','мечта'],['to protect','защищать']],f:['Go get it.','Иди и добейся.',92],
q:[
['mc','What does the boy want to be?',['a coach','a professional player','a teacher'],1,'Going pro — стать профессионалом.',2],
['mc','How well did the father play?',['not very well','better than most people','He never played.'],0,'Below average — ниже среднего.',12],
['mc','What does the father think about his son’s future?',['He will be good at nothing.','He will be good at many things, but not at this one.','He will be a star.'],1,'Многое получится отлично, только не это.',21],
['gap','He does not want his son to play all day and ___.','night','All day and night — круглые сутки.',25],
['mc','Why does the father speak to him again?',['He wants to go home.','He wants to teach him a new game.','He sees that his words hurt the boy.'],2,'Мальчик бросил мяч. Отец понял, что был неправ.',54],
['tf','He says that the boy should believe his father when he says «you can’t».','FALSE','Не верить никому, даже ему самому.',62],
['gap','If you have a dream, you should ___ it.','protect','Мечту нужно защищать.',75],
['mc','Why do people tell you that you can’t do something?',['because they want to help','because they could not do it themselves','because they know you well'],1,'Те, кто сам не смог, говорят, что и ты не сможешь.',80]],
say:['Has anybody ever told you that you could not do something? What happened?','Тебе когда-нибудь говорили, что у тебя не получится? Что было дальше?','When I started learning English, a friend told me it was too late. I was upset, but I did not stop. Now I can watch films in English, and he asks me for advice.']},

{id:'notting1',yt:'G5GF_fLeIFk',t:'Ноттинг Хилл: книжный магазин',en:'Notting Hill',y:1999,lv:'B1',a:22,b:212,d:'В магазин путеводителей заходит звезда кино. И ещё вор. Британский юмор.',
w:[['to browse','просматривать'],['amusing','забавный'],['a security camera','камера наблюдения'],['trousers','брюки'],['to apologise','извиняться'],['a signature','подпись'],['for free','бесплатно']],f:['I’ll think about it.','Я подумаю.',66],
q:[
['mc','What does the woman want?',['to find a present','to look around','to sell a book'],1,'Помощь ей не нужна, она просто посмотрит.',25],
['mc','Which country are the books about?',['Turkey','Italy','Greece'],0,'Речь о путеводителях по Турции.',44],
['gap','One book is better because its writer has really ___ to the country.','been','Автор действительно там был.',50],
['mc','How does William know about the stolen book?',['A customer told him.','He counted the books.','He saw it on camera.'],2,'В этой части магазина камера.',82],
['gap','William says he will call the ___.','police','Он вызовет полицию.',99],
['mc','What can the thief do to solve the problem?',['return the book or buy it','pay a fine','leave the shop at once'],0,'Либо вернуть книгу на место, либо купить.',112],
['tf','William is serious when he speaks about books without a signature.','FALSE','Это шутка: автор подписывает всё подряд, так что книга без подписи — редкость.',140],
['mc','The thief asks the woman for two things. What does he get?',['her phone number only','her signature only','both'],1,'Автограф он получил, а номер телефона — нет.',148],
['gap','William gives her the second book for ___.','free','Throw in for free — добавить бесплатно.',200]],
say:['You work in a shop and see someone steal something. What do you do?','Ты работаешь в магазине и видишь, как кто-то крадёт. Что ты сделаешь?','I would speak to the person quietly. I would say that I saw everything and ask him to put the thing back. If he refused, I would call the police.']},

{id:'notting2',yt:'G5GF_fLeIFk',t:'Ноттинг Хилл: в гостях',en:'Notting Hill',y:1999,lv:'B1',a:436,b:550,d:'Уильям волнуется и предлагает гостье всё, что есть в холодильнике.',
w:[['sugary','приторно-сладкий'],['an apricot','абрикос'],['to taste of','иметь вкус чего-либо'],['nevertheless','тем не менее'],['surreal','нереальный, как во сне']],f:['I’d better be going.','Мне, пожалуй, пора.',500],
q:[
['mc','What does William offer first?',['coffee','tea','water'],1,'Сначала чай, как настоящий британец.',438],
['mc','What does he say about the fruit drink?',['It is healthy.','It is expensive.','It is disgusting.'],2,'Disgusting, sugary — отвратительный и приторный.',456],
['gap','He offers her apricots in ___.','honey','Абрикосы в меду.',468],
['mc','Why does he think this food makes no sense?',['The fruit loses its own taste.','It is too expensive.','It is bad for your teeth.'],0,'Абрикосы становятся на вкус как мёд. Тогда проще купить мёд.',472],
['tf','She takes some food.','FALSE','Она отказывается и от еды.',486],
['mc','What does he ask her after that?',['if she likes her job','if she is tired','if she always says no'],2,'Она отказалась от всего, вот он и спрашивает. Её ответ — снова «нет».',492],
['gap','He says that meeting her was strange, but ___.','nice','Surreal, but nice. Потом он сам ругает себя за эту фразу.',540]],
say:['A guest comes to your home. What do you offer? What do you say?','К тебе пришёл гость. Что ты предложишь и что скажешь?','I would ask if he would like a cup of tea or something to eat. Then I would show him the room and ask about his day.']},

{id:'big',yt:'3ERuhks3GNk',t:'Большой',en:'Big',y:1988,lv:'B1',a:0,b:150,d:'Мальчик в теле взрослого попал на совещание в компанию игрушек.',
w:[['market share','доля рынка'],['to turn into','превращаться в'],['a skyscraper','небоскрёб'],['a bug','жук'],['claws','клешни, когти'],['to crush','раздавить']],f:['I don’t get it.','Я не понимаю.',31],
q:[
['mc','What can the new toy do?',['It is a building that becomes a robot.','It is a car that can fly.','It is a robot that can speak.'],0,'Turns from a building into a robot.',36],
['mc','What does Josh ask about the toy?',['how much it costs','what is fun about it','who made it'],1,'Его интересует, что тут весёлого.',44],
['gap','The answer is full of numbers: sales went up from 27 to ___ per cent.','45|forty-five|forty five','С 27 до 45 процентов.',52],
['gap','This happened in the last ___ years.','two|2','За последние два года.',57],
['mc','Why does Josh not like the toy?',['It is too small.','It breaks easily.','Playing with a building is not interesting.'],2,'Играть со зданием скучно.',78],
['gap','Josh’s idea is a robot that turns into a ___.','bug|insect','Bug, большое доисторическое насекомое.',88],
['gap','It could pick up a ___ and crush it.','car','Клешнями она могла бы схватить машину.',98],
['mc','What do the other people think?',['They are bored.','They like the idea.','They laugh at him.'],1,'Все начинают предлагать варианты.',105],
['tf','The man who presented the first toy is happy for Josh.','FALSE','Он злится: нельзя просто прийти и сказать «жуки».',125]],
say:['Invent a toy for children. What can it do, and why is it fun?','Придумай игрушку. Что она умеет и почему с ней весело?','My toy is a small dog that can change colour. When you are sad, it turns blue. Children would love it because it feels like a real friend.']},

{id:'catchme',yt:'qyngj0M-LQk',t:'Поймай меня, если сможешь',en:'Catch Me If You Can',y:2002,lv:'B1',a:14,b:78,d:'Фрэнк притворяется врачом и очень старается звучать умно.',
w:[['to fracture','сломать (кость)'],['tibia','большая берцовая кость'],['to concur','соглашаться (формально)'],['to stitch up','зашить рану'],['a cast','гипс']],f:['Do you concur?','Вы согласны, коллега?',33],
q:[
['mc','What happened to the boy?',['He fell off a bicycle.','He was in a car crash.','He fell from a tree.'],0,'Bicycle accident.',20],
['gap','He has broken his ___.','leg|tibia','Tibia — кость ноги ниже колена.',24],
['mc','What does Frank ask the young doctor?',['if he is tired','if he agrees','if he knows the boy'],1,'Concur = agree.',32],
['mc','Why does the young doctor look lost?',['He does not understand what he should agree with.','He has just arrived.','He knows Frank is lying.'],0,'Он переспрашивает: «С чем, сэр?»',36],
['gap','He thinks they should take an ___.','x-ray|x ray|xray','Нужен рентген.',51],
['mc','What do they want to do next?',['send him to another hospital','put his leg in a cast','give him a new bicycle'],1,'Зашить и наложить гипс.',53],
['tf','Frank says that the doctors can work without him.','TRUE','Он хвалит их и спешит уйти.',60]],
say:['Have you ever pretended to know something? What happened?','Ты когда-нибудь делал вид, что что-то знаешь? Чем это кончилось?','At my first job I said I knew a computer program. In fact I had never seen it. I spent the whole night watching lessons, and in the morning I could use it.']},

{id:'prada',yt:'b2f2Kqt_KcE',t:'Дьявол носит Prada',en:'The Devil Wears Prada',y:2006,lv:'B2',a:0,b:110,d:'Собеседование, к которому Энди совсем не готова. Быстрая американская речь.',
w:[['to graduate from','окончить (университет)'],['an assistant','помощник'],['editor-in-chief','главный редактор'],['a janitor','уборщик'],['a union','профсоюз'],['to fit in','вписываться'],['glamorous','гламурный']],f:['Thank you for your time.','Спасибо, что уделили время.',104],
q:[
['mc','Why did Andy come to New York?',['to study fashion','to become a journalist','to open a business'],1,'Она хочет быть журналисткой.',18],
['gap','Before this interview she sent ___ to many companies.','letters','Разослала письма повсюду.',26],
['mc','What does Andy admit about the magazine?',['She has never read it.','She reads it every month.','She used to work for it.'],0,'На вопрос, читает ли она Runway, она отвечает «нет».',36],
['tf','Andy knew who Miranda was before today.','FALSE','До сегодняшнего дня она о ней не слышала.',40],
['mc','How does Miranda describe Andy?',['as too young','as lazy','as a person with no sense of style'],2,'No style or sense of fashion. И это был не вопрос.',46],
['gap','At university Andy was the ___ of the student newspaper.','editor|editor-in-chief|editor in chief','Главный редактор университетской газеты.',62],
['mc','What did she win a competition with?',['articles about cleaners’ rights','a fashion photo','a short film'],0,'Серия статей о профсоюзе уборщиков (janitors).',66],
['mc','What does Andy say about herself at the end?',['She is glamorous.','She is clever and learns quickly.','She has many friends in fashion.'],1,'Она признаёт, что не вписывается, но умна и быстро учится.',84],
['mc','What happens when the man comes in?',['Miranda introduces them.','He offers Andy a job.','He starts talking about work as if Andy were not there.'],2,'Он сразу говорит о платье и головном уборе.',94]],
say:['You are at a job interview. Why should they choose you?','Ты на собеседовании. Почему должны выбрать тебя?','I may not have much experience, but I learn fast and I finish what I start. In my last job I learned a new system in a week. I would bring the same energy to your team.']},

{id:'social',yt:'VlSkPA60ujQ',t:'Социальная сеть',en:'The Social Network',y:2010,lv:'C1',a:0,b:139,d:'Марк и Эрика говорят очень быстро и о разном. 16+: намёки на личную жизнь.',
w:[['obsessed','одержимый'],['exclusive','закрытый, для избранных'],['straightforward','прямой, честный'],['supportive','поддерживающий'],['exhausting','изматывающий'],['a nerd','ботаник']],f:['I was stating a fact.','Я просто констатировал факт.',117],
q:[
['mc','What does Erica say about Mark and the clubs?',['He is obsessed with them.','He knows nothing about them.','He should join one.'],0,'Она шутит, что ему нужен врач и лекарство.',3],
['gap','Mark says that being obsessed is not the same as being ___.','motivated','Одержимый и мотивированный — разные вещи.',15],
['mc','Why does Mark want to get into a club?',['to make his parents happy','to get a better life','to play sports'],1,'Они закрытые, весёлые и ведут к лучшей жизни.',28],
['mc','What does Mark promise if he gets in?',['to buy her a present','to help her study','to introduce her to important people'],2,'Он сказал это так, будто сама она с ними не встретилась бы.',48],
['mc','What does Erica tell him then?',['They are no longer a couple.','She wants to join too.','She needs more time.'],0,'Она повторяет его слово straightforward и говорит, что они расстались.',65],
['gap','Erica repeats that she has to go and ___.','study','Учиться. Марк с этим спорит.',100],
['mc','Why does Mark think she does not have to?',['She is very clever.','Her university is not as good as his.','The exams are over.'],1,'Он намекает, что её университет слабее. Это и звучит обидно.',118],
['gap','To change the subject, Mark suggests getting some ___.','food','Он предлагает поесть.',125],
['tf','Erica really wants to stay friends.','FALSE','Она сказала это только из вежливости.',133]],
say:['Why do people sometimes hurt each other without meaning to? Give an example.','Почему люди иногда обижают друг друга, сами того не желая?','I think people often focus on facts and forget about feelings. For instance, someone may say that your job is easy. He means it as a simple comment, but it sounds as if he does not respect you.']},

{id:'goodwill',yt:'h6XlRn8-CsY',t:'Умница Уилл Хантинг',en:'Good Will Hunting',y:1997,lv:'C1',a:0,b:130,d:'Шон рассказывает, как познакомился с женой. Бостонский акцент, есть грубые слова.',
w:[['the World Series','финал чемпионата по бейсболу'],['a sidewalk','тротуар (амер.)'],['to rush the field','выбежать на поле'],['to regret','жалеть'],['counselling','работа психолога']],f:['You’re kidding me.','Да ты шутишь.',105],
q:[
['mc','Why does Sean remember the date so well?',['It was his birthday.','There was a historic baseball game.','He got his first job.'],1,'Шестой матч финала, 21 октября 1975.',4],
['gap','He and his friends slept outside to get ___.','tickets','Ночевали на улице ради билетов.',14],
['mc','Where was Sean when he saw the girl?',['at the stadium','in the street','in a bar'],2,'Они ждали начала игры в баре.',20],
['mc','Will asks if Sean ran onto the field. What is the answer?',['No, because he did not go to the game.','Yes, with his friends.','No, because the police stopped him.'],0,'Его там вообще не было.',64],
['mc','What did Sean do with his ticket?',['He sold it.','He left it to his friends.','He lost it.'],1,'Он подвинул билет друзьям через стол и извинился.',92],
['mc','Why did his friends not argue?',['They saw that he was serious.','They did not like baseball.','They were drunk.'],0,'Они увидели это по его глазам.',100],
['gap','Sean was married to Nancy for ___ years.','18|eighteen','Восемнадцать лет.',113],
['mc','Why did he stop working for some years?',['He was tired.','He moved to another city.','His wife was ill.'],2,'Когда жена заболела, он оставил работу.',116],
['tf','Sean is sorry that he missed the game.','FALSE','Об этом он не жалеет совсем. Он жалел бы, если бы не заговорил с ней.',108]],
say:['Describe a choice that changed your life. Do you regret it?','Опиши выбор, который изменил твою жизнь. Жалеешь ли ты о нём?','Five years ago I could have stayed in a safe job, but I decided to work for myself. It was harder than I expected. Still, I do not regret it, because I have learned more than ever before.']}
];

/* ===== список ===== */
const vdS=()=>S.vd||(S.vd={});
const vdT=t=>`${Math.floor(t/60)}:${String(Math.round(t)%60).padStart(2,'0')}`;
const vdN=()=>Object.keys(S.vd||{}).length;
function vVideo(){const D=S.vd||{};let lv='',h=`<header class="top"><div><div class="hello">Отрывки из фильмов</div><h1>Видео</h1></div><div class="stats"><div><b>${vdN()}/${VID.length}</b>разобрано</div></div></header>
 <p class="mut" style="margin:-6px 0 14px;font-size:15px">К каждой сцене 7 заданий: от слов и простых вопросов до диктанта и пересказа.</p>`;
 VID.forEach(x=>{if(x.lv!==lv){if(lv)h+='</div>';lv=x.lv;h+=`<div class="toc-h"><b>${lv}</b><small>${LV[lv]||''}</small></div><div class="toc">`}
  h+=`<button class="vcard" onclick="vdOpen('${x.id}')"><span class="vth"><img src="https://i.ytimg.com/vi/${x.yt}/mqdefault.jpg" alt="" loading="lazy" onerror="this.remove()"><i>${vdT(x.b-x.a)}</i></span><span class="b"><b>${esc(x.t)}</b><small>${esc(x.d)}</small>${vdDone(x.id)?`<em>${vdDone(x.id)===VST.length?'✓ все задания':`заданий: ${vdDone(x.id)} из ${VST.length}`}</em>`:''}</span></button>`});
 $('#view').innerHTML=h+`</div><p class="mut" style="font-size:13px;margin:14px 2px 0">Ролики показывает YouTube с каналов киностудий и их партнёров. Нужен интернет. Перед роликом может быть реклама.</p>`}

/* ===== плеер: официальный встроенный YouTube ===== */
let VP=null;
function vdApi(){return vdApi.p||(vdApi.p=new Promise((ok,no)=>{if(window.YT&&YT.Player)return ok();window.onYouTubeIframeAPIReady=ok;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{vdApi.p=null;s.remove();no()};document.head.appendChild(s)}))}
function vdOff(){clearInterval(vdOff.tm);clearTimeout(vdOff.to);if(VP){try{VP.destroy()}catch(e){}VP=null}}
function vdFail(){const x=IX&&IX.v,b=$('#vbox');if(!x||!b||IX.rdy)return;clearTimeout(vdOff.to);b.innerHTML=`<div class="vfail"><p>Видео не загрузилось. Проверь интернет или VPN.</p><a class="pill" href="https://www.youtube.com/watch?v=${x.yt}&t=${x.a}s" target="_blank" rel="noopener">Открыть на YouTube</a><button class="pill" onclick="vdLoad()">Ещё раз</button></div>`}
function vdLoad(){const x=IX.v,me=IX;vdOff();IX.rdy=0;$('#vbox').innerHTML='<div id="vyt"></div>';vdOff.to=setTimeout(vdFail,15000);
 vdApi().then(()=>{if(IX!==me)return;VP=new YT.Player('vyt',{width:'100%',height:'100%',videoId:x.yt,playerVars:{start:x.a,playsinline:1,rel:0,modestbranding:1,hl:'ru'},
  events:{onReady:()=>{if(IX===me){me.rdy=1;clearTimeout(vdOff.to);vdCCset()}},onApiChange:()=>{if(IX===me)vdCCset()},onStateChange:e=>{if(IX===me&&e.data===1)vdCCset()},onError:()=>{me.rdy=0;vdFail()}}});
  /* отрывок заканчивается в точке b; для одного вопроса — примерно через 14 секунд */
  vdOff.tm=setInterval(()=>{if(!me.rdy||!VP||!VP.getPlayerState||VP.getPlayerState()!==1)return;const t=VP.getCurrentTime();if(me.stop&&t>=me.stop&&t<me.stop+3){me.stop=0;VP.pauseVideo()}else if(t>=x.b&&t<x.b+3)VP.pauseVideo()},250)}).catch(()=>{if(IX===me)vdFail()})}
function vdGo(t,len){if(!IX||!IX.rdy||!VP)return toast('Видео ещё загружается');stopAll();IX.stop=len?Math.min(t+len,IX.v.b):0;VP.seekTo(t,true);VP.playVideo()}
function vdBack(){if(VP&&IX.rdy){IX.stop=0;VP.seekTo(Math.max(IX.v.a,VP.getCurrentTime()-5),true);VP.playVideo()}}
function vdRate(b){if(!VP||!IX.rdy)return;IX.slow=!IX.slow;VP.setPlaybackRate(IX.slow?.75:1);b.classList.toggle('done',IX.slow)}
/* YouTube может включить субтитры сам (настройка аккаунта или телефона), поэтому состояние выставляем при каждом запуске */
function vdCCset(){if(!VP||!IX)return;try{if(IX.cc){VP.loadModule('captions');VP.setOption('captions','track',{languageCode:'en'})}else{VP.setOption('captions','track',{});VP.unloadModule('captions')}}catch(e){}}
function vdCC(b){if(!IX.cap)return toast('Сначала выполни задание на слух. Субтитры откроются после проверки');if(!VP||!IX.rdy)return;IX.cc=!IX.cc;vdCCset();b.classList.toggle('done',IX.cc)}

/* ===== задание ===== */
function vdOpen(id){const x=VID.find(v=>v.id===id);ieOpen({kind:'V',t:x.t,v:x,a:[],min:0});
 ieBody([''],`<div id="vbox"></div><div class="vctl"><button class="pill" onclick="vdGo(IX.v.a)">▶︎ Сначала</button><button class="pill" onclick="vdBack()">−5 сек</button><button class="pill" onclick="vdRate(this)">Медленнее</button><button class="pill" id="vcc" style="opacity:.45" onclick="vdCC(this)">Субтитры</button></div>`);
 vdLoad();vdHub()}
const vdPlayBtn=(t,l,len)=>`<button class="vrp" onclick="vdGo(${Math.max(0,t-1)},${len||14})">▶︎ ${l||vdT(t)}</button>`;
/* ===== 7 заданий от лёгкого к сложному ===== */
const VST=[['Слова','выбери перевод','Легко'],['Что ты услышал','отметь слова, которые звучат','Легко'],['Вопросы по сцене','выбор, пропуски, верно или нет','Средне'],['Порядок событий','расставь по очереди','Средне'],['Найди ошибку','одно слово в предложении неверное','Сложнее'],['Диктант','запиши фразу со слуха','Сложно'],['Пересказ','напиши своими словами','Сложно']];
/* результаты: вопросы (3-е задание) лежат в S.vd, остальные в S.vs */
const vdRes=(id,n)=>n===3?(S.vd||{})[id]:((S.vs||{})[id]||{})[n];
const vdDone=id=>VST.filter((_,i)=>vdRes(id,i+1)).length;
function vdCap(on){IX.cap=on;const b=$('#vcc');if(!b)return;b.style.opacity=on?'':'.45';if(!on&&IX.cc){IX.cc=false;b.classList.remove('done');vdCCset()}}
function vdPane(h,f){$('#ixp0').innerHTML=h;$('#ixp0').scrollTop=0;$('#ixf').innerHTML=f||''}
function vdHub(){const x=IX.v;IX.st=0;IX.fin=1;vdCap(false);let lv='';const nx=VST.findIndex((_,i)=>!vdRes(x.id,i+1));
 vdPane(`<div class="mut" style="font-size:14px">${esc(x.en)}, ${x.y}. Уровень ${x.lv}</div><p style="margin:4px 0 6px">${esc(x.d)}</p><p class="mut" style="font-size:14px;margin:0">Сначала посмотри сцену целиком, потом иди по заданиям.</p>
 ${VST.map((t,i)=>{const r=vdRes(x.id,i+1),hd=t[2]!==lv?`<div class="sec">${lv=t[2]}</div>`:'';return`${hd}<button class="li" style="margin-bottom:8px" onclick="vdStep(${i+1})"><span class="k">${i+1}</span><div><b>${t[0]}</b><small>${t[1]}</small></div><span class="st ${r?'ok':''}" style="white-space:nowrap">${r||''}</span></button>`}).join('')}
 <div class="sec">Выражение из сцены</div><div class="card"><b style="font:600 21px var(--serif)">${esc(x.f[0])}</b><p class="mut" style="margin:4px 0 10px">${esc(x.f[1])}</p>${vdPlayBtn(x.f[2],'услышать в фильме')} <button class="vrp" data-say="${esc(x.f[0])}"><i class="ic spk"></i> диктор</button></div>
 <button class="btn g" onclick="vdSay('${x.id}')">Рассказать вслух по теме сцены</button>`,nx<0?'<button class="btn" onclick="ieClose()">Готово</button>':`<button class="btn" onclick="vdStep(${nx+1})">${nx?'Дальше':'Начать'}: ${VST[nx][0].toLowerCase()}</button>`)}
const vdHead=n=>`<div class="mut" style="font-size:14px">Задание ${n} из ${VST.length}, ${VST[n-1][2].toLowerCase()}</div><h2 style="margin:2px 0 6px">${VST[n-1][0]}</h2>`;
const vdFoot='<div style="display:flex;gap:8px"><button class="btn g" style="flex:0 0 34%;margin:0" onclick="vdHub()">К списку</button><button class="btn" style="margin:0" onclick="vdCheck()">Проверить</button></div>';
const vdQHTML=q=>q.map((q,i)=>{const bt=(v,l)=>`<button class="opt" data-q="${i}" data-v="${v}">${esc(l)}</button>`,t=q[q.length-1];
 return`<div class="iq"><div class="qt"><b>${i+1}</b><span>${esc(q[1]).replace('___',`<input data-q="${i}" aria-label="Ответ ${i+1}" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false">`)}</span></div>${q[0]==='mc'?`<div class="opts">${q[2].map((o,j)=>bt(String(j),o)).join('')}</div>`:q[0]==='tf'?`<div class="tf3">${bt('TRUE','TRUE')}${bt('FALSE','FALSE')}</div>`:''}${typeof t==='number'?`<div style="margin:10px 0 0 30px">${vdPlayBtn(t,'это место')}</div>`:''}</div>`}).join('');
function vdStep(n){const x=IX.v,e=VEX[x.id];IX.st=n;IX.fin=0;IX.a=[];vdCap(false);let h='';
 if(n===1){IX.q=shuf(x.w).map(w=>{const o=shuf([w[1],...shuf(x.w.filter(v=>v!==w)).slice(0,2).map(v=>v[1])]);return['mc',w[0],o,o.indexOf(w[1]),'','']});h='<p class="mut">Эти слова помогут понять сцену.</p>'+vdQHTML(IX.q)}
 if(n===2){IX.on={};IX.q=shuf([...e.h[0].split('|').map(w=>[w,1]),...e.h[1].split('|').map(w=>[w,0])]);h=`<p class="mut">Включи сцену и отметь слова, которые в ней звучат. Их ${e.h[0].split('|').length}.</p><div class="vchips">${IX.q.map((w,i)=>`<button class="pill" data-h="${i}">${esc(w[0])}</button>`).join('')}</div>`}
 if(n===3){IX.q=x.q;h='<p class="mut">Отвечай на слух. Вопросы идут в том же порядке, что и события.</p>'+vdQHTML(x.q)}
 if(n===4){IX.ord=[];IX.q=shuf(e.ev.map((t,i)=>[t,i]));if(IX.q.every((v,i)=>v[1]===i))IX.q.reverse();h=`<p class="mut">Нажимай на события в том порядке, в каком они происходят. Повторное нажатие отменяет.</p><div class="opts">${IX.q.map((v,i)=>`<button class="opt vord" data-o="${i}"><i></i><span>${esc(v[0])}</span></button>`).join('')}</div>`}
 if(n===5){IX.q=e.fx;h=`<p class="mut">В каждом предложении одно слово не соответствует сцене. Найди его и нажми.</p>${e.fx.map((f,i)=>`<div class="iq"><div class="qt"><b>${i+1}</b><span>${f[0].split(' ').map(w=>`<button class="vw" data-x="${i}" data-w="${esc(w.replace(/[.,]/g,''))}">${esc(w)}</button>`).join(' ')}</span></div></div>`).join('')}`}
 if(n===6){IX.q=e.dc;h=`<p class="mut">Слушай отрывок столько раз, сколько нужно, и запиши фразу целиком. Перевод подскажет, какую.</p>${e.dc.map((d,i)=>`<div class="iq"><div class="qt"><b>${i+1}</b><span>${esc(d[1])}</span></div><div style="margin:0 0 10px 30px">${vdPlayBtn(d[2],'слушать',8)}</div><input class="vdi" data-q="${i}" aria-label="Фраза ${i+1}" placeholder="Что сказал герой?" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false"></div>`).join('')}`}
 if(n===7){const mn={A2:30,B1:45,B2:60,C1:70}[x.lv];IX.mn=mn;h=`<p>What happens in this scene? Напиши не меньше ${mn} слов на английском. Постарайся использовать слова из списка:</p><div class="vchips" id="vuse">${x.w.map(w=>`<span class="pill" title="${esc(w[1])}">${esc(w[0])}</span>`).join('')}</div><textarea class="ieta" id="vtx" aria-label="Пересказ" placeholder="At the beginning…">${esc((S.vt||{})[x.id]||'')}</textarea><div class="wc"><span>Минимум ${mn} слов</span><b id="vwc"></b></div>`}
 vdPane(vdHead(n)+h,vdFoot);if(n===7)vdType();
 $('#ixb').onclick=vdTap;$('#ixb').oninput=ev=>{if(!IX||IX.kind!=='V')return;if(ev.target.id==='vtx')vdType();else if(ev.target.dataset.q!==undefined)IX.a[+ev.target.dataset.q]=ev.target.value}}
function vdTap(ev){if(!IX||IX.kind!=='V'||IX.fin)return;const b=ev.target.closest('[data-v],[data-h],[data-o],[data-x]');if(!b)return;const d=b.dataset;
 if(d.v!==undefined){IX.a[+d.q]=d.v;b.parentNode.querySelectorAll('.opt').forEach(o=>o.classList.toggle('sel',o===b))}
 else if(d.h!==undefined){IX.on[d.h]=!IX.on[d.h];b.classList.toggle('done',IX.on[d.h])}
 else if(d.o!==undefined){const i=+d.o,p=IX.ord.indexOf(i);p<0?IX.ord.push(i):IX.ord.splice(p,1);document.querySelectorAll('.vord').forEach(o=>{const k=IX.ord.indexOf(+o.dataset.o);o.classList.toggle('sel',k>=0);o.firstChild.textContent=k<0?'':k+1})}
 else{IX.a[+d.x]=d.w;document.querySelectorAll(`.vw[data-x="${d.x}"]`).forEach(o=>o.classList.toggle('sel',o===b))}}
/* какие слова из списка уже использованы: основа слова, чтобы засчитывались формы */
const vdUsed=(w,t)=>{const k=w.toLowerCase().replace(/^(to be|to|an?|the) /,'').replace(/\(.*\)/,'').split(/[^a-z]+/).filter(v=>v.length>2).sort((a,b)=>b.length-a.length)[0]||w;return new RegExp('\\b'+k.slice(0,Math.max(4,k.length-2)),'i').test(t)};
function vdType(){const t=$('#vtx').value,x=IX.v;(S.vt||(S.vt={}))[x.id]=t;clearTimeout(vdType.t);vdType.t=setTimeout(save,600);$('#vwc').textContent=ieWc(t);[...$('#vuse').children].forEach((c,i)=>c.classList.toggle('done',vdUsed(x.w[i][0],t)))}
/* диктант: сравниваем слова, сокращения раскрываем */
const vdNm=s=>s.toLowerCase().replace(/[’`]/g,"'").replace(/can't|cannot/g,'can not').replace(/won't/g,'will not').replace(/n't/g,' not').replace(/'re/g,' are').replace(/'m/g,' am').replace(/'s/g,' is').replace(/'ll/g,' will').replace(/'ve/g,' have').replace(/anymore/g,'any more').replace(/[^a-z0-9 ]/g,' ').trim().split(/\s+/).filter(Boolean);
function vdLcs(a,b){const D=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)D[i][j]=a[i]===b[j]?D[i+1][j+1]+1:Math.max(D[i+1][j],D[i][j+1]);const hit=new Set;let i=0,j=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){hit.add(i);i++;j++}else if(D[i+1][j]>=D[i][j+1])i++;else j++}return hit}
function vdCheck(){const x=IX.v,e=VEX[x.id],n=IX.st,ask=(g,t)=>g?g<t&&!confirm(`Без ответа: ${t-g}. Проверить сейчас?`):(toast('Сначала ответь'),true);let ok=0,all=0,r='';
 const row=(t,g,l,c,p)=>`<div class="rv"><div class="en">${t}</div><div class="r ${g?'ok':'bad'}">${l}</div>${c?`<div class="mut">${c}</div>`:''}${p||''}</div>`;
 if(n===1||n===3){const Q=IX.q;all=Q.length;if(ask(Q.filter((_,i)=>IX.a[i]).length,all))return;
  r=Q.map((q,i)=>{const v=IX.a[i],g=ieOk(q,v);if(g)ok++;const mc=q[0]==='mc',an=mc?q[2][q[3]]:q[2].split('|')[0],sh=!v?'нет ответа':mc?q[2][+v]:v,t=q[q.length-1];
   return row(esc(q[1].replace('___','…')),g,g?(n===1?esc(an):'Верно: '+esc(an)):`${esc(sh)} → ${esc(an)}`,n===3?esc(q[q.length-2]):'',typeof t==='number'?`<div style="margin-top:8px">${vdPlayBtn(t)}</div>`:'')}).join('')}
 if(n===2){const on=Object.values(IX.on).filter(Boolean).length;if(!on)return toast('Отметь хотя бы одно слово');all=IX.q.length;
  r=IX.q.map((w,i)=>{const g=!!IX.on[i]===!!w[1];if(g)ok++;return row(esc(w[0]),g,g?(w[1]?'Звучит, верно':'Не звучит, верно'):(w[1]?'Звучит, ты пропустил':'Этого слова в сцене нет'))}).join('')}
 if(n===4){all=e.ev.length;if(IX.ord.length<all)return toast('Расставь все события');
  r=e.ev.map((t,i)=>{const g=IX.q[IX.ord[i]][1]===i;if(g)ok++;return row(`${i+1}. ${esc(t)}`,g,g?'На своём месте':`У тебя здесь: ${esc(IX.q[IX.ord[i]][0])}`)}).join('')}
 if(n===5){all=e.fx.length;if(ask(e.fx.filter((_,i)=>IX.a[i]).length,all))return;
  r=e.fx.map((f,i)=>{const g=IX.a[i]===f[1];if(g)ok++;return row(esc(f[0]),g,g?`Верно: ${esc(f[1])} → ${esc(f[2])}`:`${esc(IX.a[i]||'нет ответа')}. Ошибка в слове ${esc(f[1])} → ${esc(f[2])}`)}).join('')}
 if(n===6){if(ask(e.dc.filter((_,i)=>(IX.a[i]||'').trim()).length,e.dc.length))return;
  r=e.dc.map((d,i)=>{const a=vdNm(d[0]),b=vdNm(IX.a[i]||''),h=vdLcs(a,b);ok+=h.size;all+=a.length;const g=h.size===a.length&&b.length===a.length;
   return row(esc(d[0]),g,g?'Всё верно':`Ты написал: ${esc(IX.a[i]||'ничего')}`,g?'':`Пропущено или неверно: ${a.filter((_,k)=>!h.has(k)).map(esc).join(', ')||'есть лишние слова'}`,`<div style="margin-top:8px">${vdPlayBtn(d[2],'',8)} <button class="vrp" data-say="${esc(d[0])}"><i class="ic spk"></i> диктор</button></div>`)}).join('')}
 let sc=`${ok}/${all}`,tx='';
 if(n===7){tx=$('#vtx').value.trim();const wc=ieWc(tx),u=x.w.filter(w=>vdUsed(w[0],tx)).length;if(wc<Math.round(IX.mn*.6))return toast(`Напиши ещё: сейчас слов ${wc}, нужно ${IX.mn}`);ok=8;all=8;sc='✓';
  r=`<p>${wc} слов${wc<IX.mn?`, лучше хотя бы ${IX.mn}`:''}. Слов из списка: ${u}${u<3?', попробуй добавить ещё':''}.</p><div id="vlt"></div><details class="ctx rule"><summary>Образец пересказа</summary><div class="mdl">${esc(e.sm)}</div></details><button class="btn g" style="margin-top:12px" onclick="vdAI()">Скопировать запрос для проверки в ИИ</button>`}
 const was=vdRes(x.id,n),bt=!was||ok>parseInt(was);if(bt){if(n===3)vdS()[x.id]=sc;else{S.vs=S.vs||{};(S.vs[x.id]=S.vs[x.id]||{})[n]=sc}}
 addXP(was?2:n===3?ok+5:n>5?8:5);save();sfx('win');IX.fin=1;vdCap(true);const p=ok/all,nw=n===1?x.w.filter(w=>!S.my.some(m=>m.en===w[0])).length:0;
 vdPane(`${vdHead(n)}${n===7?'':`<div class="bigb">${sc}</div><p class="mut" style="margin:8px 0 4px">${p===1?'Всё верно.':p>=.7?'Хорошо. Посмотри места с ошибками.':n===1?'Повтори слова и попробуй снова.':'Трудно, это нормально. Включи субтитры, посмотри сцену ещё раз и попробуй снова.'}</p>`}
 ${nw?`<button class="btn g" id="vwd" onclick="vdWords()">Добавить слова в повторение: ${nw}</button>`:''}${n===7?'':'<div class="sec">Разбор</div>'}${r}
 <button class="btn g" style="margin-top:14px" onclick="vdStep(${n})">${n===7?'Исправить текст':'Пройти ещё раз'}</button>`,`<div style="display:flex;gap:8px"><button class="btn g" style="flex:0 0 34%;margin:0" onclick="vdHub()">К списку</button>${n<VST.length?`<button class="btn" style="margin:0" onclick="vdStep(${n+1})">Дальше: ${VST[n][0].toLowerCase()}</button>`:'<button class="btn" style="margin:0" onclick="ieClose()">Готово</button>'}</div>`);
 if(n===7){IX.tx=tx;ltShow($('#vlt'),tx,false)}}
function vdAI(){const x=IX.v;ieCopy(`You are an English teacher. I am a ${x.lv} student. I watched a short scene from the film "${x.en}" and wrote a summary. Correct my mistakes, explain them in Russian, and show an improved version that keeps my ideas and is suitable for level ${x.lv}.\n\nMY SUMMARY:\n${IX.tx}`)}
function vdWords(){let n=0;IX.v.w.forEach(w=>{if(!S.my.some(m=>m.en===w[0]))n+=pushWord(w[0],w[1],'')});save();$('#vwd').remove();toast(`Добавлено слов: ${n}. Они придут в «Повторении»`)}
function vdSay(id){const x=VID.find(v=>v.id===id);ieClose();startLesson({q:[exTalk([...x.say,x.lv])],review:1,label:'talk'})}
