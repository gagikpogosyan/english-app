/* =====================================================================
   ДОПОЛНИТЕЛЬНЫЕ ДАННЫЕ: ссылки на учебники, неправильные глаголы,
   дрилл-тренажёры, разговорные вопросы, диалоги. Всё можно дополнять.
   ===================================================================== */

/* Соответствие юнитов темам учебников (книги — для параллельного изучения, их материалы здесь не используются).
   Murphy — «Essential Grammar in Use» (синий, A1–B1): ищи эти разделы в оглавлении.  */
const MURPHY={
u1:['am/is/are','am/is/are (questions)'],u2:['a/an','am/is/are (questions)'],u3:['my/your/his/her…',"Kate's camera (possessive 's)"],
u4:['this/that/these/those','a/an and plurals'],u5:['at/on/in (time)','numbers'],u6:['I do / work / like (present simple)',"I don't… (negative)",'Do you…? (questions)'],
u7:['present simple: he/she/it','Does he…? / He doesn\'t…'],u8:['countable and uncountable','some and any','much / many / a lot'],
u9:['there is / there are','at / on / in (places)','next to, under, between, opposite'],u10:['can and could'],u11:['I am doing (present continuous)','I am doing and I do'],
u12:['was/were'],u13:['worked / got / went (past simple)',"I didn't… Did you…?"],u14:["I'm going to…",'will / shall'],
u15:['comparatives (older than…)','superlatives (the oldest…)'],u16:['I have done (present perfect)','Have you ever…?'],
u17:['I was doing (past continuous)','I was doing and I did'],u18:['How long have you…?','for / since / ago','I have done and I did'],
u19:['must','have to','should'],u20:['if and when','will / might'],u21:['is done / was done (passive)'],u22:['used to','who / which / that']};
const EF={A1:'English File Beginner',A2:'English File Elementary',B1:'English File Pre-intermediate',B2:'English File Upper-intermediate',C1:'English File Advanced'};

/* Неправильные глаголы: инфинитив | Past Simple | Past Participle | перевод */
const IRREG=`be|was / were|been|быть
become|became|become|становиться
begin|began|begun|начинать
break|broke|broken|ломать
bring|brought|brought|приносить
build|built|built|строить
buy|bought|bought|покупать
catch|caught|caught|ловить
choose|chose|chosen|выбирать
come|came|come|приходить
cost|cost|cost|стоить
cut|cut|cut|резать
do|did|done|делать
draw|drew|drawn|рисовать
drink|drank|drunk|пить
drive|drove|driven|водить
eat|ate|eaten|есть
fall|fell|fallen|падать
feel|felt|felt|чувствовать
find|found|found|находить
fly|flew|flown|летать
forget|forgot|forgotten|забывать
get|got|got|получать
give|gave|given|давать
go|went|gone|идти, ехать
grow|grew|grown|расти
have|had|had|иметь
hear|heard|heard|слышать
hold|held|held|держать
keep|kept|kept|хранить
know|knew|known|знать
learn|learnt|learnt|учить
leave|left|left|уходить, оставлять
lend|lent|lent|одалживать
let|let|let|позволять
lose|lost|lost|терять
make|made|made|делать, создавать
mean|meant|meant|значить
meet|met|met|встречать
pay|paid|paid|платить
put|put|put|класть
read|read|read|читать
ride|rode|ridden|ездить верхом
ring|rang|rung|звонить
run|ran|run|бегать
say|said|said|сказать
see|saw|seen|видеть
sell|sold|sold|продавать
send|sent|sent|посылать
show|showed|shown|показывать
shut|shut|shut|закрывать
sing|sang|sung|петь
sit|sat|sat|сидеть
sleep|slept|slept|спать
speak|spoke|spoken|говорить
spend|spent|spent|тратить
stand|stood|stood|стоять
steal|stole|stolen|красть
swim|swam|swum|плавать
take|took|taken|брать
teach|taught|taught|учить (кого-то)
tell|told|told|рассказывать
think|thought|thought|думать
throw|threw|thrown|бросать
understand|understood|understood|понимать
wake|woke|woken|просыпаться
wear|wore|worn|носить (одежду)
win|won|won|побеждать
write|wrote|written|писать`;

/* Данные для дрилла (в духе сборников упражнений: много коротких однотипных предложений) */
const DRILL={
/* [инфинитив, 3-е лицо, продолжение] */
verbs:[['work','works','in an office'],['go','goes','to school'],['watch','watches','TV in the evening'],['study','studies','English'],['have','has','breakfast at eight'],['play','plays','tennis'],['do','does','homework'],['wash','washes','the dishes'],['fly','flies','to Paris every month'],['read','reads','books'],['cook','cooks','dinner'],['drink','drinks','coffee'],['live','lives','in London'],['teach','teaches','maths'],['finish','finishes','work at six'],['try','tries','new food'],['buy','buys','bread every day'],['like','likes','music'],['speak','speaks','French'],['write','writes','emails']],
subj3:['He','She','My brother','Anna','Our teacher','My friend'],
subjN:['I','You','We','They','My parents'],
be:[['I','am'],['He','is'],['She','is'],['It','is'],['We','are'],['You','are'],['They','are'],['My mother','is'],['The children','are'],['Tom and I','are']],
beC:['at home','tired','happy','in the office','from Moscow','busy','late','ready','at school','hungry'],
plural:'book|books;box|boxes;city|cities;child|children;man|men;woman|women;foot|feet;tooth|teeth;mouse|mice;person|people;knife|knives;leaf|leaves;bus|buses;baby|babies;day|days;potato|potatoes;sheep|sheep;fish|fish;wife|wives;watch|watches;glass|glasses;toy|toys;country|countries;dress|dresses',
comp:'big|bigger|biggest;small|smaller|smallest;hot|hotter|hottest;happy|happier|happiest;good|better|best;bad|worse|worst;far|further|furthest;interesting|more interesting|most interesting;beautiful|more beautiful|most beautiful;expensive|more expensive|most expensive;easy|easier|easiest;cheap|cheaper|cheapest;old|older|oldest;young|younger|youngest;long|longer|longest;tall|taller|tallest;fast|faster|fastest;busy|busier|busiest;nice|nicer|nicest;thin|thinner|thinnest',
aan:'an|apple;an|egg;an|hour;a|university;an|umbrella;a|car;an|orange;a|house;an|honest man;a|uniform;an|idea;a|banana;an|elephant;a|year;an|island;a|hotel;an|old man;a|useful tool;an|English book;a|European city',
/* смешанные времена: [предложение, ответ, неверные] */
tenses:[['I usually ___ (go) to bed at eleven.','go','am going|went'],['Look! It ___ (snow).','is snowing','snows|snowed'],['We ___ (see) a great film yesterday.','saw','have seen|see'],['She ___ (live) here since 2018.','has lived','lives|lived'],['Tomorrow I ___ (visit) my aunt. I have tickets.','am going to visit','visit|visited'],['At 7 pm yesterday I ___ (cook).','was cooking','cooked|am cooking'],['He ___ (not / like) cheese.','doesn\'t like','don\'t like|isn\'t like'],['___ you ever ___ (be) to Rome?','Have … been','Did … be|Were … been'],['Listen! Somebody ___ (sing).','is singing','sings|sang'],['They ___ (move) to Kazan two years ago.','moved','have moved|move'],['I ___ (know) him for ten years.','have known','know|knew'],['Water ___ (boil) at 100 degrees.','boils','is boiling|boiled'],['When I arrived, they ___ (have) dinner.','were having','had|have'],['I think it ___ (be) sunny tomorrow.','will be','is|was'],['She ___ (just / leave).','has just left','just left|is just leaving'],['What ___ you ___ (do) now?','are … doing','do … do|did … do'],['My father ___ (work) in a bank. He is a manager.','works','is working|worked'],['I ___ (lose) my keys. I can\'t open the door.','have lost','lost|lose'],['___ she ___ (call) you last night?','Did … call','Has … called|Does … call'],['If it ___ (rain), we will stay at home.','rains','will rain|rained'],['The museum ___ (build) in 1850.','was built','built|is built'],['I ___ (not / see) him yet.','haven\'t seen','didn\'t see|don\'t see'],['We ___ (play) chess every Sunday.','play','are playing|played'],['He ___ (read) when the phone rang.','was reading','read|is reading'],['Next year I ___ (be) thirty.','will be','am|was']]
};

/* Разговор о себе: [вопрос, перевод, пример ответа, уровень] */
const TALK=[
['What is your name?','Как тебя зовут?','My name is Alex.','A1'],['Where are you from?','Откуда ты?','I am from Russia. I live in Moscow.','A1'],['How old are you?','Сколько тебе лет?','I am thirty years old.','A1'],
['What do you do?','Чем ты занимаешься?','I am an engineer. I work in an office.','A1'],['Do you have any brothers or sisters?','У тебя есть братья или сёстры?','Yes, I have one sister. She is a student.','A1'],
['What time do you usually get up?','Во сколько ты обычно встаёшь?','I usually get up at seven o\'clock.','A1'],['What do you like doing in your free time?','Что ты любишь делать в свободное время?','I like reading books and playing football.','A1'],
['What is your favourite food?','Какая у тебя любимая еда?','My favourite food is pizza.','A1'],['Can you swim?','Ты умеешь плавать?','Yes, I can swim, but not very well.','A1'],
['Describe your home.','Опиши свой дом.','I live in a flat. There are two rooms and a small kitchen.','A1'],['What are you doing right now?','Что ты делаешь прямо сейчас?','I am learning English on my phone.','A1'],
['What did you do last weekend?','Что ты делал на прошлых выходных?','I visited my friends and we watched a film.','A2'],['Where were you yesterday evening?','Где ты был вчера вечером?','I was at home. I was tired after work.','A2'],
['What are you going to do tomorrow?','Что ты собираешься делать завтра?','I am going to work and then go to the gym.','A2'],['Is your city bigger than Moscow?','Твой город больше Москвы?','No, it is smaller, but it is very beautiful.','A2'],
['Have you ever been abroad?','Ты бывал за границей?','Yes, I have been to Turkey and Georgia.','A2'],['What was your best holiday?','Какой у тебя был лучший отпуск?','My best holiday was in Sochi. The weather was great.','A2'],
['Why are you learning English?','Зачем ты учишь английский?','I am learning English because I want to travel.','A2'],
['What were you doing at eight o\'clock yesterday?','Что ты делал вчера в восемь?','I was having dinner with my family.','B1'],['How long have you lived in your city?','Как долго ты живёшь в своём городе?','I have lived here for ten years.','B1'],
['What should a person do to stay healthy?','Что нужно делать, чтобы быть здоровым?','You should sleep well, eat healthy food and do sport.','B1'],['What will you do if the weather is bad this weekend?','Что ты будешь делать, если на выходных будет плохая погода?','If the weather is bad, I will stay at home and read.','B1'],
['What did you use to do when you were a child?','Чем ты занимался в детстве?','I used to play football with my friends every day.','B1'],['Tell me about a person who is important to you.','Расскажи о человеке, который важен для тебя.','My mother is a person who always helps me.','B1']];

/* Диалоги по ролям: ты говоришь реплики B */
const DIALOGS=[
{t:'In a café',ru:'В кафе',lvl:'A1',l:[['A','Hi! What can I get you?','Здравствуйте! Что вам принести?'],['B','Can I have a coffee, please?','Можно мне кофе, пожалуйста?'],['A','Sure. Anything else?','Конечно. Что-нибудь ещё?'],['B','Yes, a piece of chocolate cake.','Да, кусочек шоколадного торта.'],['A','Is that for here or to go?','Здесь или с собой?'],['B','For here, please. How much is it?','Здесь, пожалуйста. Сколько это стоит?'],['A','That\'s six pounds fifty.','Шесть фунтов пятьдесят.'],['B','Here you are. Thank you!','Вот, пожалуйста. Спасибо!']]},
{t:'Meeting someone new',ru:'Знакомство',lvl:'A1',l:[['A','Hello! I\'m Kate. What\'s your name?','Привет! Я Кейт. Как тебя зовут?'],['B','Hi, Kate. My name is Max.','Привет, Кейт. Меня зовут Макс.'],['A','Nice to meet you. Where are you from?','Приятно познакомиться. Откуда ты?'],['B','I\'m from Russia. And you?','Я из России. А ты?'],['A','I\'m from Canada. What do you do?','Я из Канады. Чем ты занимаешься?'],['B','I\'m a programmer. I work from home.','Я программист. Работаю из дома.'],['A','Cool! Do you like it?','Круто! Тебе нравится?'],['B','Yes, I love my job.','Да, я люблю свою работу.']]},
{t:'Asking the way',ru:'Как пройти',lvl:'A1',l:[['B','Excuse me, where is the station?','Простите, где вокзал?'],['A','Go straight and turn left at the bank.','Идите прямо и поверните налево у банка.'],['B','Is it far from here?','Это далеко отсюда?'],['A','No, it\'s about five minutes on foot.','Нет, минут пять пешком.'],['B','Thank you very much!','Большое спасибо!'],['A','You\'re welcome.','Пожалуйста.']]},
{t:'In a shop',ru:'В магазине одежды',lvl:'A2',l:[['A','Can I help you?','Вам помочь?'],['B','Yes, I\'m looking for a jacket.','Да, я ищу куртку.'],['A','What size are you?','Какой у вас размер?'],['B','Medium, I think. Can I try this one on?','Думаю, средний. Можно примерить эту?'],['A','Of course. The changing rooms are over there.','Конечно. Примерочные вон там.'],['B','It\'s a bit small. Do you have a bigger one?','Немного маловата. У вас есть побольше?'],['A','Yes, here you are.','Да, вот, пожалуйста.'],['B','Perfect. I\'ll take it.','Отлично. Я её возьму.']]},
{t:'At the hotel',ru:'В отеле',lvl:'A2',l:[['A','Good evening. How can I help you?','Добрый вечер. Чем могу помочь?'],['B','Hi, I have a reservation. My name is Ivanov.','Здравствуйте, у меня бронь. Моя фамилия Иванов.'],['A','Yes, a double room for three nights.','Да, двухместный номер на три ночи.'],['B','That\'s right. Is breakfast included?','Верно. Завтрак включён?'],['A','Yes, breakfast is from seven to ten.','Да, завтрак с семи до десяти.'],['B','Great. What\'s the Wi-Fi password?','Отлично. Какой пароль от Wi-Fi?'],['A','It\'s on your key card. Enjoy your stay!','Он на вашей карте-ключе. Приятного отдыха!'],['B','Thank you!','Спасибо!']]},
{t:'At the doctor\'s',ru:'У врача',lvl:'A2',l:[['A','What seems to be the problem?','На что жалуетесь?'],['B','I have a headache and a sore throat.','У меня болит голова и горло.'],['A','How long have you felt like this?','Как давно вы так себя чувствуете?'],['B','Since Monday. I also feel very tired.','С понедельника. Ещё я очень устаю.'],['A','You have a cold. You should stay in bed.','У вас простуда. Вам стоит полежать в постели.'],['B','Should I take any medicine?','Мне нужно принимать лекарства?'],['A','Take these tablets twice a day.','Принимайте эти таблетки два раза в день.'],['B','Thank you, doctor.','Спасибо, доктор.']]},
{t:'Making plans',ru:'Планы на выходные',lvl:'B1',l:[['A','Are you doing anything this Saturday?','Ты что-нибудь делаешь в эту субботу?'],['B','Not really. Why?','Не особо. А что?'],['A','We\'re going to the lake. Do you want to come?','Мы едем на озеро. Хочешь с нами?'],['B','I\'d love to! What time are you leaving?','С удовольствием! Во сколько вы выезжаете?'],['A','At nine. If it rains, we\'ll go to the cinema.','В девять. Если пойдёт дождь, пойдём в кино.'],['B','Sounds good. Should I bring anything?','Звучит здорово. Мне что-нибудь взять?'],['A','Maybe some snacks.','Может, какие-нибудь закуски.'],['B','No problem. See you on Saturday!','Без проблем. Увидимся в субботу!']]},
{t:'A job interview',ru:'Собеседование',lvl:'B1',l:[['A','Tell me a little about yourself.','Расскажите немного о себе.'],['B','I\'m a designer and I have worked in this area for five years.','Я дизайнер и работаю в этой сфере пять лет.'],['A','Why do you want to work for us?','Почему вы хотите работать у нас?'],['B','Your company makes products that I really like.','Ваша компания делает продукты, которые мне очень нравятся.'],['A','What was your biggest success?','Какой ваш самый большой успех?'],['B','I designed an app which was used by a million people.','Я спроектировал приложение, которым пользовался миллион человек.'],['A','Great. Do you have any questions?','Отлично. У вас есть вопросы?'],['B','Yes. When will I hear from you?','Да. Когда я получу ответ?']]}
];
